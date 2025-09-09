import Anthropic from "@anthropic-ai/sdk";

const anthropic = process.env.ANTHROPIC_API_KEY
  ? new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY })
  : null;

export async function claudeChat(query: string): Promise<string> {
  if (!anthropic) return "❌ Claude API key missing.";

  const response = await anthropic.messages.create({
    model: "claude-3-opus-20240229",
    max_tokens: 500,
    messages: [{ role: "user", content: query }],
  });

  return response.content[0]?.text ?? "⚠️ No response from Claude.";
}
