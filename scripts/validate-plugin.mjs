import { readFileSync, existsSync, statSync } from "node:fs";

const fail = (message) => {
  console.error("FAIL: " + message);
  process.exitCode = 1;
};
const root = new URL("../", import.meta.url);
const read = (relative) => readFileSync(new URL(relative, root), "utf8");
const has = (relative) => existsSync(new URL(relative, root));

let manifest;
try { manifest = JSON.parse(read("plugin.json")); }
catch (error) { fail("plugin.json is not valid JSON: " + error.message); }

if (manifest) {
  if (manifest.$schema !== "https://agent-plugins.org/schemas/1.0.0/plugin.schema.json") fail("unexpected schema declaration");
  if (manifest.name !== "project-relay") fail("manifest name must be project-relay");
  if (manifest.version !== "0.4.0") fail("manifest version must be 0.4.0");
  const ui = manifest.extensions?.["com.openai"]?.interface ?? {};
  if (!ui.displayName?.trim()) fail("displayName is required");
  if (!ui.shortDescription?.trim()) fail("shortDescription is required");
  if ([...ui.shortDescription].length > 30) fail("shortDescription must be 30 characters or fewer");
  if (!ui.longDescription?.trim()) fail("longDescription is required");
  if (!["Productivity", "Developer Tools", "Other"].includes(ui.category)) fail("category must be a supported exact title");
  if (typeof ui.defaultPrompt !== "string" || !ui.defaultPrompt.trim()) fail("defaultPrompt must be a non-empty string");
  for (const key of ["websiteURL", "supportURL", "privacyPolicyURL", "termsOfServiceURL"]) {
    if (!/^https:\/\//.test(ui[key] ?? "")) fail(key + " must be an absolute HTTPS URL");
  }
  if (ui.logo !== "./assets/project-relay-icon.png" || ui.composerIcon !== "./assets/project-relay-icon.png") fail("logo and composerIcon must reference the packaged icon");
  const publication = manifest.extensions?.["com.openai"]?.publication ?? {};
  if (!Array.isArray(publication.countries) || publication.countries.length !== 0) fail("countries must be [] for worldwide availability");
  if (!publication.translations?.["zh-CN"]?.subtitle || !publication.translations?.["zh-CN"]?.description) fail("zh-CN translation is required");
  if (manifest.extensions?.["com.openai"]?.review?.commerce !== false) fail("commerce must be explicitly false");
}
for (const [path, label] of [
  ["skills/project-handoff/SKILL.md", "skill"],
  ["agents/openai.yaml", "agent metadata"],
  ["skills/project-handoff/references/handoff-template.md", "handoff template"],
  ["assets/project-relay-icon.png", "listing icon"],
  ["GLOBAL_INSTRUCTIONS.md", "global instructions"],
  [".codex-plugin/plugin.json", "Codex plugin manifest"]
]) if (!has(path)) fail("missing " + label);

if (has("skills/project-handoff/SKILL.md")) {
  const skill = read("skills/project-handoff/SKILL.md");
  if (!skill.replace(/\r\n/g, "\n").startsWith("---\n")) fail("skill frontmatter is missing");
  if (!/^name:\s*project-handoff\s*$/m.test(skill)) fail("skill name does not match its directory");
  if (!/^description:\s*.+$/m.test(skill)) fail("skill description is required");
  if (!skill.includes("立即生成或更新 PROJECT_HANDOFF.md")) fail("AMBER must create a full handoff before RED");
  for (const heading of ["每轮轻量检查", "提前预警策略", "RED — 立即交接", "新会话接管提示词"]) {
    if (!skill.includes(heading)) fail("missing skill guidance: " + heading);
  }
}
if (has("agents/openai.yaml") && !/^\s*allow_implicit_invocation:\s*true\s*$/m.test(read("agents/openai.yaml"))) fail("implicit invocation must be enabled");
if (has("GLOBAL_INSTRUCTIONS.md")) {
  const instructions = read("GLOBAL_INSTRUCTIONS.md").trim();
  if (instructions.length > 1500) fail("global instructions exceed 1500 characters (" + instructions.length + ")");
  if (!instructions.includes("所有普通 ChatGPT 会话")) fail("global instructions must apply to all chats");
  if (!instructions.includes("新会话接管提示词")) fail("global instructions must require a takeover prompt");
}
if (has("package.json") && manifest) {
  const pkg = JSON.parse(read("package.json"));
  if (pkg.version !== manifest.version) fail("package.json and plugin.json versions differ");
}
if (has(".codex-plugin/plugin.json") && manifest) {
  const codex = JSON.parse(read(".codex-plugin/plugin.json"));
  if (codex.version !== manifest.version) fail("Codex and OpenAI manifest versions differ");
}
if (has("assets/project-relay-icon.png")) {
  const iconPath = new URL("assets/project-relay-icon.png", root);
  const size = statSync(iconPath).size;
  if (size > 5 * 1024 * 1024) fail("icon exceeds 5 MiB");
  const b = readFileSync(iconPath);
  if (b.readUInt32BE(0) !== 0x89504e47) fail("icon is not a PNG");
  if (b.readUInt32BE(16) < 256 || b.readUInt32BE(20) < 256) fail("listing icon must be at least 256x256");
}
if (process.exitCode) process.exit(process.exitCode);
console.log("Project Relay v0.4.0 early-warning and handoff validation passed.");
