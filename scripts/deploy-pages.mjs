/**
 * Builds the static site and publishes it to the gh-pages branch.
 * Pass --build-only to stop before publishing.
 */
import { execSync } from "node:child_process";
import { mkdirSync, readdirSync, renameSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

const site = "https://dinotang.github.io";
const out = path.resolve("out");
const run = (command, options) => execSync(command, { stdio: "inherit", ...options });

/** On Windows the export writes "__next.a.b.txt" as nested folders. The browser asks for the dotted name. */
function flattenPrefetchFiles(directory) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const folder = path.join(directory, entry.name);
    if (!entry.name.startsWith("__next.")) {
      flattenPrefetchFiles(folder);
      continue;
    }
    for (const file of readdirSync(folder, { recursive: true, withFileTypes: true })) {
      if (!file.isFile()) continue;
      const source = path.join(file.parentPath, file.name);
      renameSync(source, path.join(directory, path.relative(directory, source).split(path.sep).join(".")));
    }
    rmSync(folder, { recursive: true });
  }
}

rmSync(out, { recursive: true, force: true });
run("npm run build", { env: { ...process.env, STATIC_EXPORT: "true", NEXT_PUBLIC_SITE_URL: site } });
mkdirSync(out, { recursive: true });
flattenPrefetchFiles(out);
writeFileSync(path.join(out, ".nojekyll"), "");

if (!process.argv.includes("--build-only")) {
  const remote = execSync("git remote get-url origin").toString().trim();
  const git = (command) => run(`git ${command}`, { cwd: out });
  git("init -q -b gh-pages");
  git("config core.autocrlf false");
  git("add -A");
  git('commit -q -m "Publish site"');
  git(`push --force ${remote} gh-pages`);
  console.log(`Published. ${site} updates within a few minutes.`);
}
