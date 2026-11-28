// PostToolUse(Edit|Write): run prettier on the edited file. Never blocks.
import { execFileSync } from "node:child_process";

const input = JSON.parse(await new Response(process.stdin).text());
const file = input.tool_input?.file_path ?? "";

if (/\.(tsx?|jsx?|mjs|cjs|css|json|md)$/.test(file)) {
  try {
    execFileSync("npx", ["--no-install", "prettier", "--write", "--ignore-unknown", file], {
      cwd: process.env.CLAUDE_PROJECT_DIR,
      stdio: "ignore",
    });
  } catch {}
}
