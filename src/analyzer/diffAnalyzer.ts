import fs from "fs";

export function loadDiff(path: string): string {
  return fs.readFileSync(path, "utf-8");
}
