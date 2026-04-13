export async function callAI(prompt, maxTokens = 400) {
  try {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: maxTokens,
        messages: [{ role: "user", content: prompt }],
      }),
    });
    const data = await res.json();
    if (data.error) return { ok: false, error: data.error.message };
    const text = data.content?.find((b) => b.type === "text")?.text || "";
    return { ok: true, text: text.trim() };
  } catch (e) {
    return { ok: false, error: e.message };
  }
}
