export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not configured in Vercel" });
  }

  const { texts, targetLang } = req.body || {};
  if (!Array.isArray(texts) || !texts.length || (targetLang !== "kn" && targetLang !== "hi")) {
    return res.status(400).json({ error: "Invalid translation request" });
  }

  const safeTexts = texts.slice(0, 30).map((t) => String(t || "").slice(0, 400));
  const langName = targetLang === "kn" ? "Kannada" : "Hindi";

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `Translate each string in the following JSON array into natural, clear ${langName} for a civic alert portal in Tumakuru, Karnataka. Return ONLY a valid JSON array of translated strings in the exact same order, with no markdown fences or extra text.\n\n${JSON.stringify(safeTexts)}`
                }
              ]
            }
          ],
          generationConfig: { temperature: 0.1, maxOutputTokens: 1200 }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({ error: "Translation API error" });
    }

    const raw =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      Array.isArray(data.candidates[0].content.parts)
        ? data.candidates[0].content.parts.map((p) => p.text || "").join("").trim()
        : "";

    const cleaned = raw.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "").trim();
    const translated = JSON.parse(cleaned);
    if (!Array.isArray(translated)) {
      return res.status(502).json({ error: "Invalid translation format" });
    }

    return res.status(200).json({ translations: translated });
  } catch (err) {
    return res.status(500).json({ error: "Translation failed" });
  }
}
