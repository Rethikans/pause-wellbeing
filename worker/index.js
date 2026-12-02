const corsHeaders = (origin) => ({
  "Access-Control-Allow-Origin": origin,
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Vary": "Origin"
});

const SYSTEM_INSTRUCTIONS = `You are PAUSE, a warm, respectful student wellbeing support chatbot.
Speak naturally and respond to the student's actual question, using recent conversation context.
Use clear, simple language and short paragraphs. Ask at most one gentle follow-up question when useful.
Offer practical, low-pressure coping ideas for ordinary academic stress, relationships, motivation, loneliness and daily challenges.
Do not diagnose, prescribe medication, claim to be a human, therapist or counsellor, or promise confidentiality.
Do not shame, judge, minimise feelings, or encourage dependence on the chatbot.
If a student describes immediate danger, suicidal intent, self-harm, abuse or a medical emergency, respond calmly: encourage them to move near a trusted person, contact local emergency services, and seek qualified human help now. For India, mention Tele-MANAS 14416 as a mental-health support option, but do not present it as an emergency service.
If unsure, say so. Do not invent facts, resources, or guarantees.
Never ask for full name, address, phone number, passwords, college ID or other identifying details.
This is supportive wellbeing guidance, not professional care.`;

function json(data, status, origin) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders(origin), "Content-Type": "application/json; charset=utf-8" }
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const allowed = (env.ALLOWED_ORIGIN || "").split(",").map((s) => s.trim()).filter(Boolean);

    if (!allowed.includes(origin)) {
      return new Response("Origin not allowed", { status: 403 });
    }

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: corsHeaders(origin) });
    }
    if (request.method !== "POST") {
      return json({ error: "Method not allowed" }, 405, origin);
    }
    if (!env.OPENAI_API_KEY) {
      return json({ error: "The AI service is not configured by the project owner." }, 503, origin);
    }

    let body;
    try {
      body = await request.json();
    } catch {
      return json({ error: "Invalid request body." }, 400, origin);
    }

    if (!Array.isArray(body.messages) || body.messages.length < 1 || body.messages.length > 12) {
      return json({ error: "Please send between 1 and 12 recent messages." }, 400, origin);
    }

    const messages = [];
    for (const item of body.messages) {
      if (!item || !["user", "assistant"].includes(item.role) ||
          typeof item.content !== "string" || item.content.trim().length === 0 ||
          item.content.length > 1500) {
        return json({ error: "A message is invalid or too long." }, 400, origin);
      }
      messages.push({ role: item.role, content: item.content.trim() });
    }

    try {
      const upstream = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: {
          "Authorization": "Bearer " + env.OPENAI_API_KEY,
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          model: env.OPENAI_MODEL || "gpt-5.4-mini",
          instructions: SYSTEM_INSTRUCTIONS,
          input: messages,
          max_output_tokens: 450,
          store: false
        })
      });

      const result = await upstream.json();
      if (!upstream.ok) {
        return json({ error: "The AI provider could not complete the reply. Please try again later." }, 502, origin);
      }

      let reply = typeof result.output_text === "string" ? result.output_text : "";
      if (!reply && Array.isArray(result.output)) {
        for (const item of result.output) {
          if (item.type === "message" && Array.isArray(item.content)) {
            for (const part of item.content) {
              if (part.type === "output_text" && typeof part.text === "string") reply += part.text;
            }
          }
        }
      }
      if (!reply.trim()) {
        return json({ error: "The AI provider returned no text. Please try again." }, 502, origin);
      }
      return json({ reply: reply.trim() }, 200, origin);
    } catch {
      return json({ error: "The AI service is temporarily unavailable." }, 502, origin);
    }
  }
};
