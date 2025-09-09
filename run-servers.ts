// run-servers.ts
import { createChatServer } from "./chat/chat-server";
// import { createFileServer } from "./files-server";
// import { createDbServer } from "./db-server";

async function startServers() {
    try {
        await Promise.all([
        createChatServer(),
        // createFileServer(),
        // createDbServer(),
        ]);

        console.log("✅ All MCP servers started successfully");
    }catch (err) {
        console.error("❌ Failed to start MCP servers:", err);

        if (typeof process !== "undefined" && process.exit) {
            process.exit(1);
        }
    }
}

startServers();
