export function diffToChangedFiles(diff: string): string[] {
  return diff
    .split("\n")
    .filter(line => line.startsWith("diff --git"))
    .map(line => {
      // diff --git a/src/userService.ts b/src/userService.ts
      const parts = line.split(" ");
      return parts[3].replace("b/", "");
    });
}
