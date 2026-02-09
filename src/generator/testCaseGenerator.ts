import { storyToScenarios } from "../analyzer/storyToScenarios.js";
import { diffToChangedFiles } from "../analyzer/diffToFiles.js";
import { loadCodeContext } from "../analyzer/codeContextLoader.js";

type GenerateTestsInput = {
  diff: string;
  story: string;
  framework: string;
};

export async function generateTests({
  diff,
  story,
  framework,
}: GenerateTestsInput): Promise<string> {
  const scenarios = storyToScenarios(story);
  const changedFiles = diffToChangedFiles(diff);
  const codeContext = loadCodeContext(changedFiles);
  
  return `
${framework} Test Cases
=====================
Changed files:
${changedFiles.map(f => `- ${f}`).join("\n")}
 
Code Context:
${codeContext}

Test files:
${scenarios
  .map((s) => `- [${s.category.toUpperCase()}] ${s.id}: ${s.description}`)
  .join("\n")}
`;
}
