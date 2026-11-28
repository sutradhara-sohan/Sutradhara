// Stop: lint + typecheck. On failure, exit 2 so Claude sees the errors and keeps working.
import { execSync } from "node:child_process";

const input = JSON.parse(await new Response(process.stdin).text());
if (input.stop_hook_active) process.exit(0); // already continuing from a previous block; avoid loops

try {
  execSync("npm run --silent lint && npm run --silent typecheck", {
    cwd: process.env.CLAUDE_PROJECT_DIR,
    stdio: ["ignore", "pipe", "pipe"],
  });
} catch (e) {
  const out = `${e.stdout ?? ""}${e.stderr ?? ""}`.trim().slice(-4000);
  console.error(`Lint/typecheck failed — fix before finishing:\n${out}`);
  process.exit(2);
}
