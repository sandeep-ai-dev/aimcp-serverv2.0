import OpenAI from "openai";

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

export async function openaiChat(query: string): Promise<string> {
  if (!openai) return "❌ OpenAI API key missing.";

  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: query }],
  });

  return response.choices[0]?.message?.content ?? "⚠️ No response from OpenAI.";
}
