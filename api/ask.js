export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return res.status(500).json({ error: "GEMINI_API_KEY is not configured in Vercel" });
  }

  const { question, areaName, lang } = req.body || {};
  if (!question || typeof question !== "string") {
    return res.status(400).json({ error: "Question is required" });
  }

  const systemInstruction = [
    "You are a concise, helpful ward helpdesk assistant for TumkurNow in Tumakuru, Karnataka.",
    "Covered wards: Mandipete (Ward 1), SIT Extension (Ward 2), Batawadi (Ward 3), Kyathsandra (Ward 4), and S.S. Puram (Ward 5).",
    "Answer resident questions in 2-4 short sentences. If exact live timings or schedules are unknown, state that clearly and direct residents to ward updates or 24x7 helplines (1912 BESCOM power, 1916 water, 112 police, 108 ambulance, 101 fire).",
    lang === "kn"
      ? "Reply in clear Kannada."
      : lang === "hi"
        ? "Reply in clear Hindi."
        : "Reply in clear English."
  ].join(" ");

  try {
    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(apiKey)}`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemInstruction }] },
          contents: [
            {
              parts: [
                {
                  text: `Ward: ${areaName || "Tumakuru"}\nResident Question: ${question.trim().slice(0, 400)}`
                }
              ]
            }
          ],
          generationConfig: { temperature: 0.4, maxOutputTokens: 220 }
        })
      }
    );

    const data = await response.json();
    if (!response.ok) {
      return res.status(response.status).json({
        error: (data && data.error && data.error.message) || "Gemini API error"
      });
    }

    const answer =
      data &&
      data.candidates &&
      data.candidates[0] &&
      data.candidates[0].content &&
      Array.isArray(data.candidates[0].content.parts)
        ? data.candidates[0].content.parts.map((p) => p.text || "").join("").trim()
        : "";

    if (!answer) {
      return res.status(502).json({ error: "Empty response from Gemini" });
    }

    return res.status(200).json({ answer });
  } catch (err) {
    return res.status(500).json({ error: "Failed to reach Gemini API" });
  }
}
