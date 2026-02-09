export async function login(username: string, password: string) {
  if (!username || !password) {
    throw new Error("Missing credentials");
  }

  if (password !== "correct-password") {
    throw new Error("Invalid password");
  }

  if (username === "lockedUser") {
    throw new Error("Account locked");
  }

  return { success: true };
}
