import fs from "fs";

export function writeTestFile(path: string, content: string) {
  fs.writeFileSync(path, content);
}
