import fs from "fs";

export function loadUserStory(path: string): string {
  return fs.readFileSync(path, "utf-8");
}
