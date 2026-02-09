export type TestScenario = {
  id: string;
  description: string;
  category: "positive" | "negative" | "edge";
};

export function storyToScenarios(story: string): TestScenario[] {
  const lines = story.split("\n");

  return lines
    .filter(line => line.trim().startsWith("-"))
    .map((line, index) => {
      const description = line.replace("-", "").trim();
      const lower = description.toLowerCase();

      let category: TestScenario["category"] = "positive";
      if (lower.includes("invalid") || lower.includes("error")) {
        category = "negative";
      }
      if (lower.includes("empty") || lower.includes("missing")) {
        category = "edge";
      }

      return {
        id: `TC-${index + 1}`,
        description,
        category
      };
    });
}
