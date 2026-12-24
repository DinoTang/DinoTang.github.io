import "server-only";
import { existsSync } from "node:fs";
import path from "node:path";

/** Returns the path when the file exists in /public at build time, otherwise null. */
export function publicFile(src: string): string | null {
  return existsSync(path.join(process.cwd(), "public", src)) ? src : null;
}
