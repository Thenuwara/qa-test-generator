import { execSync } from "child_process";

export function runTests() {
  execSync("npm test", { stdio: "inherit" });
}
