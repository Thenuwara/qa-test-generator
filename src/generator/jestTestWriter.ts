export function generateJestTests(): string {
  return `
import { login } from "../src/auth/loginService";

describe("login()", () => {
  it("should login with valid credentials", async () => {
    await expect(
      login("validUser", "correct-password")
    ).resolves.toEqual({ success: true });
  });

  it("should throw error for invalid password", async () => {
    await expect(
      login("validUser", "wrong-password")
    ).rejects.toThrow("Invalid password");
  });

  it("should throw error for locked account", async () => {
    await expect(
      login("lockedUser", "correct-password")
    ).rejects.toThrow("Account locked");
  });

  it("should throw error for missing credentials", async () => {
    await expect(
      login("", "")
    ).rejects.toThrow("Missing credentials");
  });
});
`;
}
