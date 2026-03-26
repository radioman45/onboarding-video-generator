import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import path from "node:path";

const projectRoot = process.cwd();
const configPath = path.join(projectRoot, "src", "data", "company-intro.json");
const config = JSON.parse(readFileSync(configPath, "utf8"));

const browserCandidates = [
  process.env.REMOTION_BROWSER_EXECUTABLE,
  process.env.CHROME_PATH,
  process.env.EDGE_PATH,
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files\\Microsoft\\Edge\\Application\\msedge.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
].filter(Boolean);

const browserExecutable = browserCandidates.find((candidate) => existsSync(candidate));
const binariesDirectory = process.env.REMOTION_BINARIES_DIRECTORY;
const compositionId = config.meta.compositionId;
const outputPath = process.env.REMOTION_OUTPUT ?? "out/company-intro.mp4";
const shouldMute = process.env.REMOTION_FORCE_MUTED === "1" || !config.audio?.enabled;

const args = ["remotion", "render", "src/index.ts", compositionId, outputPath];

if (shouldMute) {
  args.push("--muted");
}

if (browserExecutable) {
  args.push("--browser-executable", browserExecutable);
}

if (binariesDirectory) {
  args.push("--binaries-directory", binariesDirectory);
}

console.log(
  [
    `[render-intro] composition=${compositionId}`,
    `[render-intro] output=${outputPath}`,
    `[render-intro] muted=${shouldMute}`,
    `[render-intro] browser=${browserExecutable ?? "auto-download/default"}`,
    `[render-intro] binaries=${binariesDirectory ?? "default"}`,
  ].join("\n"),
);

const command = process.platform === "win32" ? "cmd.exe" : "npx";
const commandArgs =
  process.platform === "win32" ? ["/d", "/s", "/c", "npx", ...args] : args;

const result = spawnSync(command, commandArgs, {
  cwd: projectRoot,
  stdio: "inherit",
});

if (result.error) {
  console.error(`[render-intro] failed to launch renderer: ${result.error.message}`);
}

process.exit(result.status ?? 1);
