import { spawn } from "node:child_process";

function encodeMessage(msg) {
  return `${JSON.stringify(msg)}\n`;
}

function createParser(onMessage) {
  let buffer = "";
  return (chunk) => {
    buffer += chunk.toString("utf8");
    while (true) {
      const nl = buffer.indexOf("\n");
      if (nl === -1) return;
      const line = buffer.slice(0, nl).trim();
      buffer = buffer.slice(nl + 1);
      if (!line.startsWith("{")) continue;
      onMessage(JSON.parse(line));
    }
  };
}

function waitForId(messages, id, timeoutMs = 20000) {
  return new Promise((resolve, reject) => {
    const t = setTimeout(() => reject(new Error(`Timeout waiting for id ${id}`)), timeoutMs);
    const i = setInterval(() => {
      const idx = messages.findIndex((m) => m.id === id);
      if (idx !== -1) {
        const [msg] = messages.splice(idx, 1);
        clearTimeout(t);
        clearInterval(i);
        resolve(msg);
      }
    }, 20);
  });
}

async function main() {
  const [projectId, screenId] = process.argv.slice(2);
  if (!projectId || !screenId) {
    console.error("Usage: node scripts/stitch-mcp-client.mjs <projectId> <screenId>");
    process.exit(1);
  }

  const child = spawn("npx", ["-y", "stitch-mcp"], {
    stdio: ["pipe", "pipe", "pipe"],
    shell: true,
    env: process.env,
  });

  const messages = [];
  const parse = createParser((msg) => messages.push(msg));
  child.stdout.on("data", parse);
  child.stderr.on("data", (d) => {
    const s = d.toString("utf8");
    if (s.trim()) process.stderr.write(s);
  });

  let id = 1;
  const send = (msg) => child.stdin.write(encodeMessage(msg));

  send({
    jsonrpc: "2.0",
    id: id++,
    method: "initialize",
    params: {
      protocolVersion: "2024-11-05",
      capabilities: {},
      clientInfo: { name: "codex-client", version: "0.1.0" },
    },
  });

  const initRes = await waitForId(messages, 1);
  if (initRes.error) throw new Error(`initialize failed: ${JSON.stringify(initRes.error)}`);

  send({ jsonrpc: "2.0", method: "notifications/initialized", params: {} });

  send({ jsonrpc: "2.0", id: id++, method: "tools/list", params: {} });
  const toolsRes = await waitForId(messages, 2);
  if (toolsRes.error) throw new Error(`tools/list failed: ${JSON.stringify(toolsRes.error)}`);

  send({
    jsonrpc: "2.0",
    id: id++,
    method: "tools/call",
    params: {
      name: "get_screen",
      arguments: {
        projectId,
        screenId,
      },
    },
  });

  const screenRes = await waitForId(messages, 3);
  if (screenRes.error) throw new Error(`get_screen failed: ${JSON.stringify(screenRes.error)}`);

  process.stdout.write(JSON.stringify({ tools: toolsRes.result, screen: screenRes.result }, null, 2));

  child.kill();
}

main().catch((err) => {
  console.error(err.stack || String(err));
  process.exit(1);
});
