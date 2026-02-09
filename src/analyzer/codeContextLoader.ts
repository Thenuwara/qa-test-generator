import fs from "fs";
import path from "path";

export function loadCodeContext(files: string[]): string {
  return files
    .map((file) => {
      const fullPath = path.resolve(process.cwd(), file);

      if (!fs.existsSync(fullPath)) {
        return `// File not found: ${file}`;
      }

      const content = fs.readFileSync(fullPath, "utf-8");

      return `
/* ===== ${file} ===== */
${content}
`;
    })
    .join("\n");
}
