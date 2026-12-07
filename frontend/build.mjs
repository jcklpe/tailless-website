import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const frontendDir = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.dirname(frontendDir);
const siblingCli = path.resolve(repoRoot, "..", "tailless-github-publish", "bin", "tailless-publish.mjs");

if (!fs.existsSync(siblingCli)) {
  console.error(`Expected sibling compiler at ${siblingCli}.`);
  console.error("Clone https://github.com/jcklpe/tailless-github-publish alongside tailless-website to build locally.");
  process.exit(1);
}

execFileSync(
  process.execPath,
  [
    siblingCli,
    "--content",
    path.join(repoRoot, "content"),
    "--editor-theme",
    path.join(repoRoot, "editor-theme.json"),
    "--site-theme",
    path.join(repoRoot, "site-theme"),
    ...(process.env.TAILLESS_BASE_PATH ? ["--base-path", process.env.TAILLESS_BASE_PATH] : []),
    "--site-url",
    process.env.TAILLESS_SITE_URL ?? "https://jcklpe.github.io",
    "--out",
    path.join(repoRoot, "dist"),
  ],
  { stdio: "inherit" },
);
