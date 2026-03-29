import { cookies } from "next/headers";
import { mockUsers } from "../data/mock-data";

const SESSION_COOKIE = "greek-quiz-session";

export type SessionUser = {
  username: string;
  displayName: string;
  role: "owner" | "student";
};

export async function getCurrentUser(): Promise<SessionUser | null> {
  const cookieStore = await cookies();
  const username = cookieStore.get(SESSION_COOKIE)?.value;

  if (!username) {
    return null;
  }

  const user = mockUsers.find((candidate) => candidate.username === username);

  if (!user) {
    return null;
  }

  return {
    username: user.username,
    displayName: user.displayName,
    role: user.role
  };
}

export async function createSession(username: string) {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, username, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 14
  });
}

export async function clearSession() {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}
