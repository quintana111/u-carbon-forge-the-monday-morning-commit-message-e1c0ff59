// The Monday Morning Commit Message — make.fun entry.
// Writes one sentence, in git commit message voice, explaining why
// production broke on Monday morning. Node stdlib only, no dependencies.
import { existsSync, mkdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, isAbsolute, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY =
  "fix: Friday's deploy renamed the session cache key but left the expiry job on the old one, so Monday's 9am login rush hit an empty cache and asked the database for every session at once";

function scriptDir(): string {
  return dirname(fileURLToPath(import.meta.url));
}

function resolveOutputPath(argv: string[]): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) {
    return join(resolve(fromEnv), "entry.txt");
  }
  const outputPath = process.env.OUTPUT_PATH;
  if (outputPath && outputPath.trim().length > 0) {
    return resolve(outputPath);
  }
  const arg = argv[2];
  if (arg && arg.trim().length > 0) {
    const resolved = resolve(arg);
    // A directory argument names the folder that holds entry.txt;
    // a file argument is used as-is. Detect by stat, not by suffix.
    if (existsSync(resolved) && statSync(resolved).isDirectory()) {
      return join(resolved, "entry.txt");
    }
    return resolved;
  }
  return "/output/entry.txt";
}

function main(): void {
  const out = resolveOutputPath(process.argv);
  const repo = scriptDir();
  if (isAbsolute(out) && (out === repo || out.startsWith(repo + "/"))) {
    throw new Error("refusing to write the entry inside the repository directory");
  }
  mkdirSync(dirname(out), { recursive: true });
  writeFileSync(out, ENTRY + "\n", "utf8");
}

main();
