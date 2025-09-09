import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = process.env.GEMINI_API_KEY
  ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY)
  : null;

export async function geminiChat(query: string): Promise<string> {
  if (!genAI) return "❌ Gemini API key missing.";
  const model = genAI.getGenerativeModel({ model: "gemini-pro" });

  const result = await model.generateContent(query);
  return result.response.text() ?? "⚠️ No response from Gemini.";
}
