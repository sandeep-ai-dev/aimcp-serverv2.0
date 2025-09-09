export async function ollamaChat(query: string): Promise<string> {
  try {
    const response = await fetch("http://localhost:11434/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ model: "mistral", prompt: query }),
    });

    const data = await response.json();
    return data.response ?? "⚠️ No response from Ollama.";
  } catch (err) {
    return "❌ Ollama server not running on localhost:11434.";
  }
}
