type GenerateTestInput = {
  diff: string;
  story: string;
  framework: string;
};

export async function generateTests(input: GenerateTestInput): Promise<string> {
  return `
  // Generated test cases for ${input.framework}
  `;
}
