import { loadDiff } from "./analyzer/diffAnalyzer.js";
import { loadUserStory } from "./analyzer/storyAnalyzer.js";
import { generateTests } from "./generator/testCaseGenerator.js";


async function main() {
  const diff = loadDiff("input/diff.patch");
  const story = loadUserStory("input/user-stories.md");

  const tests = await generateTests({
    diff,
    story,
    framework: "Jest"
  });

  console.log(tests);
}

main();
