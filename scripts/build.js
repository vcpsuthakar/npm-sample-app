// Minimal build: copy src/ to dist/ and record build information.
import { cpSync, mkdirSync, rmSync, writeFileSync, readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));

rmSync("dist", { recursive: true, force: true });
mkdirSync("dist", { recursive: true });
cpSync("src", "dist", { recursive: true });

writeFileSync(
  "dist/build-info.json",
  JSON.stringify(
    {
      name: pkg.name,
      version: pkg.version,
      commit: process.env.GITHUB_SHA ?? "local",
      builtAt: new Date().toISOString(),
    },
    null,
    2,
  ),
);

console.log(`Built ${pkg.name}@${pkg.version} into dist/`);
