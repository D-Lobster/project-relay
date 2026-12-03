import { readFileSync, existsSync } from "node:fs";

const fail = (message) => {
  console.error(`FAIL: ${message}`);
  process.exitCode = 1;
};

const manifestPath = new URL("../plugin.json", import.meta.url);
const skillPath = new URL("../skills/project-handoff/SKILL.md", import.meta.url);
const agentPath = new URL("../agents/openai.yaml", import.meta.url);
const templatePath = new URL("../skills/project-handoff/references/handoff-template.md", import.meta.url);

let manifest;
try {
  manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
} catch (error) {
  fail(`plugin.json is not valid JSON: ${error.message}`);
}

if (manifest) {
  if (manifest.$schema !== "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json") {
    fail("plugin.json has an unexpected schema declaration");
  }
  if (manifest.name !== "project-relay") fail("manifest name must be project-relay");
  if (!/^\d+\.\d+\.\d+$/.test(manifest.version ?? "")) fail("version must be strict SemVer");
  const subtitle = manifest.extensions?.["com.openai"]?.interface?.shortDescription ?? "";
  if (!subtitle.trim()) fail("OpenAI shortDescription is required");
  if ([...subtitle].length > 30) fail("OpenAI shortDescription must be 30 characters or fewer");
}

for (const [path, label] of [
  [skillPath, "project-handoff skill"],
  [agentPath, "agents/openai.yaml"],
  [templatePath, "handoff template"]
]) {
  if (!existsSync(path)) fail(`missing ${label}`);
}

if (existsSync(skillPath)) {
  const skill = readFileSync(skillPath, "utf8");
  if (!skill.startsWith("---\n")) fail("skill frontmatter is missing");
  if (!/^name:\s*project-handoff\s*$/m.test(skill)) fail("skill name does not match its directory");
  if (!/^description:\s*.+$/m.test(skill)) fail("skill description is required");
}

if (existsSync(agentPath)) {
  const agent = readFileSync(agentPath, "utf8");
  if (!/^\s*allow_implicit_invocation:\s*true\s*$/m.test(agent)) {
    fail("implicit invocation must be enabled");
  }
}

if (process.exitCode) {
  process.exit(process.exitCode);
}

console.log("Project Relay package validation passed.");
