// chat-server.ts
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

import { geminiChat } from "./tools/gemini-tool";
import { openaiChat } from "./tools/openai-tool";
import { claudeChat } from "./tools/claude-tool";
import { ollamaChat } from "./tools/ollama-tool";

export async function createChatServer() {
  const server = new McpServer({
    name: "secondMind-chat-server",
    version: "0.1.0",
  });

  // 🔹 Define input schema using zod
  const chatInputSchema = z.object({
    query: z.string().optional(),
    provider: z.enum(["gemini", "openai", "claude", "ollama"]).optional(),
  });

  type ChatInput = z.infer<typeof chatInputSchema>;

  // 🔹 Register the chat tool using SDK v1.x 3-argument format
  server.tool(
    "chat-generate",        // tool name
    chatInputSchema,        // input schema
    async (input: ChatInput) => {
      const query = input.query ?? "";
      const provider = input.provider ?? "gemini";

      switch (provider) {
        case "gemini":
          return { output: await geminiChat(query) };
        case "openai":
          return { output: await openaiChat(query) };
        case "claude":
          return { output: await claudeChat(query) };
        case "ollama":
          return { output: await ollamaChat(query) };
        default:
          return { output: `❌ Unknown provider: ${provider}` };
      }
    }
  );

  // 🔹 Connect transport
  const transport = new StdioServerTransport();
  await server.connect(transport);

  console.log("🚀 Chat MCP Server with multi-provider support started");
}
