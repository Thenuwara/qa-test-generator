import fs from "fs";
import path from "path";

import { loadDiff } from "./analyzer/diffAnalyzer.js";
import { loadUserStory } from "./analyzer/storyAnalyzer.js";
import { generateTests } from "./generator/testCaseGenerator.js";
import { generateJestTests } from "./generator/jestTestWriter.js";

import { execSync } from "child_process";

execSync("npm test", { stdio: "inherit" });

async function main() {
  const diff = loadDiff("input/diff.patch");
  const story = loadUserStory("input/user-stories.md");
  

  const tests = await generateTests({
    diff,
    story,
    framework: "Jest"
  });

  console.log(tests);
  console.log(generateJestTests());
  const testCode = generateJestTests();

  const testFilePath = path.resolve("src/__tests__/loginService.test.ts");
  fs.writeFileSync(testFilePath, testCode);


  console.log(`\n✅ Jest test written to ${testFilePath}`);

}

main();
