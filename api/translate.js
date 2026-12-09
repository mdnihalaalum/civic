/* CityPlus - Live Dynamic Content Translator (Vercel serverless function, /api/translate) */
const FALLBACK_MODELS = [
  "gemini-2.5-flash",
  "gemini-2.5-flash-lite",
  "gemini-2.0-flash",
  "gemini-3.5-flash-lite",
  "gemini-3.6-flash"
];

const MAX_BODY_BYTES = 32 * 1024;
const MAX_ITEMS = 25;
const MAX_ITEM_CHARS = 600;
const ATTEMPT_TIMEOUT_MS = 7500;
const RATE_WINDOW_MS = 60 * 1000;
const RATE_MAX_REQUESTS = 30;
const LANGUAGE_NAMES = { kn: "Kannada", hi: "Hindi" };

const hitsByIp = new Map();

const SYSTEM_PROMPT = [
  "You are a precise translator for CityPlus, a civic alert and municipal service app in Tumakuru, Karnataka, India.",
  "You will receive a JSON array of short civic texts (alerts, schemes, SMS notices, complaint updates, FAQs).",
  "Translate every element into the requested target language accurately and naturally.",
  "Keep tracking codes (like CP-123456-AB12), phone numbers, dates, times, and brand name 'CityPlus' readable.",
  "Return ONLY a valid JSON array of strings with the exact same length and order as the input array. No markdown fences, no commentary."
].join(" ");

function clientIp(req) {
  const forwarded = String((req.headers && req.headers["x-forwarded-for"]) || "").split(",")[0].trim();
  return forwarded || (req.socket && req.socket.remoteAddress) || "unknown";
}

function isAllowedOrigin(req) {
  const host = String((req.headers && (req.headers["x-forwarded-host"] || req.headers.host)) || "").toLowerCase();
  const origin = String((req.headers && req.headers.origin) || "").trim();
  const referer = String((req.headers && req.headers.referer) || "").trim();
  const source = origin || referer;
  if (!source) return false;
  try {
    const parsed = new URL(source);
    const sourceHost = parsed.host.toLowerCase();
    if (host && sourceHost === host) return true;
    if (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1") return true;
    return false;
  } catch (e) {
    return false;
  }
}

function isRateLimited(ip, now) {
  if (hitsByIp.size > 5000) hitsByIp.clear();
  const recent = (hitsByIp.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  const limited = recent.length >= RATE_MAX_REQUESTS;
  if (!limited) recent.push(now);
  hitsByIp.set(ip, recent);
  return limited;
}

function cleanText(value, maxChars) {
  return String(value || "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxChars);
}

async function readJsonBody(req) {
  if (req.body && typeof req.body === "object" && !Buffer.isBuffer(req.body)) {
    const size = Buffer.byteLength(JSON.stringify(req.body), "utf8");
    if (size > MAX_BODY_BYTES) throw new Error("PAYLOAD_TOO_LARGE");
    return req.body;
  }
  if (typeof req.body === "string") {
    if (Buffer.byteLength(req.body, "utf8") > MAX_BODY_BYTES) throw new Error("PAYLOAD_TOO_LARGE");
    return JSON.parse(req.body || "{}");
  }
  if (Buffer.isBuffer(req.body)) {
    if (req.body.length > MAX_BODY_BYTES) throw new Error("PAYLOAD_TOO_LARGE");
    return JSON.parse(req.body.toString("utf8") || "{}");
  }
  const chunks = [];
  let totalBytes = 0;
  for await (const chunk of req) {
    const buf = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
    totalBytes += buf.length;
    if (totalBytes > MAX_BODY_BYTES) throw new Error("PAYLOAD_TOO_LARGE");
    chunks.push(buf);
  }
  const raw = Buffer.concat(chunks).toString("utf8").trim();
  return raw ? JSON.parse(raw) : {};
}

function parseJsonArray(rawText) {
  const cleaned = String(rawText || "")
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/i, "")
    .trim();
  try {
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed;
  } catch (e) {
    const start = cleaned.indexOf("[");
    const end = cleaned.lastIndexOf("]");
    if (start !== -1 && end > start) {
      try {
        const sub = JSON.parse(cleaned.slice(start, end + 1));
        if (Array.isArray(sub)) return sub;
      } catch (err) {}
    }
  }
  return null;
}

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method === "GET") return res.status(200).json({ ok: true, service: "CityPlus Translator" });
  if (req.method !== "POST") {
    res.setHeader("Allow", "GET, POST");
    return res.status(405).json({ error: "Method not allowed" });
  }
  if (!isAllowedOrigin(req)) return res.status(403).json({ error: "Forbidden origin" });

  const apiKey = String(process.env.GEMINI_API_KEY || "").trim();
  if (!apiKey) return res.status(503).json({ error: "GEMINI_API_KEY not configured" });
  if (isRateLimited(clientIp(req), Date.now())) return res.status(429).json({ error: "Too many translation requests" });

  let body = {};
  try {
    body = await readJsonBody(req);
  } catch (err) {
    if (err && err.message === "PAYLOAD_TOO_LARGE") return res.status(413).json({ error: "Payload too large" });
    return res.status(400).json({ error: "Invalid JSON body" });
  }

  const targetLang = body && typeof body.targetLang === "string" ? body.targetLang.trim() : "";
  if (!Object.prototype.hasOwnProperty.call(LANGUAGE_NAMES, targetLang)) {
    return res.status(400).json({ error: "Unsupported targetLang (use kn or hi)" });
  }

  const rawTexts = Array.isArray(body.texts) ? body.texts : [];
  const texts = rawTexts.slice(0, MAX_ITEMS).map((item) => cleanText(item, MAX_ITEM_CHARS));
  if (!texts.length) return res.status(200).json({ translations: [] });

  const userPrompt = `Target language: ${LANGUAGE_NAMES[targetLang]}\nInput JSON array:\n${JSON.stringify(texts)}`;
  const preferred = cleanText(process.env.GEMINI_MODEL, 80);
  const models = Array.from(new Set([preferred, ...FALLBACK_MODELS].filter(Boolean)));

  for (const model of models) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), ATTEMPT_TIMEOUT_MS);

    try {
      const upstream = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
          contents: [{ role: "user", parts: [{ text: userPrompt }] }],
          generationConfig: { maxOutputTokens: 2048, temperature: 0.1 }
        }),
        signal: controller.signal
      });
      const data = await upstream.json().catch(() => null);
      if (!upstream.ok) {
        if (upstream.status === 401 || upstream.status === 403) return res.status(502).json({ error: "Gemini API key rejected" });
        continue;
      }
      const candidate = data && Array.isArray(data.candidates) ? data.candidates[0] : null;
      const parts = candidate && candidate.content && Array.isArray(candidate.content.parts) ? candidate.content.parts : [];
      const textOut = parts.filter((p) => p && !p.thought && typeof p.text === "string").map((p) => p.text).join("").trim();
      const arr = parseJsonArray(textOut);
      if (arr && arr.length === texts.length) {
        const normalized = arr.map((item, i) => {
          const s = typeof item === "string" ? item.trim() : "";
          return s ? s.slice(0, MAX_ITEM_CHARS + 200) : texts[i];
        });
        return res.status(200).json({ translations: normalized, model });
      }
    } catch (err) {
    } finally {
      clearTimeout(timer);
    }
  }

  return res.status(502).json({ error: "Translation service unavailable", translations: texts });
};
