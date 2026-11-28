// PreToolUse: block Claude from reading/writing/committing real env files. .env.example is allowed.
const input = JSON.parse(await new Response(process.stdin).text());
const { tool_name, tool_input = {} } = input;

const isSecretEnv = (s) =>
  /(^|[\s/"'=])\.env(\.[\w.-]+)?(?=$|[\s"';|&)])/.test(s) && !/\.env\.example\b/.test(s);

let target = "";
if (tool_name === "Bash") target = tool_input.command ?? "";
else target = tool_input.file_path ?? tool_input.path ?? "";

if (isSecretEnv(target)) {
  console.error(
    `Blocked: ${tool_name} touches a secret env file (${target}). Edit .env.example instead, or ask the user to change .env.local themselves.`,
  );
  process.exit(2);
}
