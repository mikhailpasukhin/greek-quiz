"use server";

import { redirect } from "next/navigation";
import { clearSession, createSession } from "../lib/mock-auth";
import { mockUsers } from "../data/mock-data";

export type LoginFormState = {
  error: string | null;
};

export async function loginAction(
  _prevState: LoginFormState,
  formData: FormData
): Promise<LoginFormState> {
  const username = String(formData.get("username") ?? "").trim();
  const password = String(formData.get("password") ?? "").trim();

  const user = mockUsers.find(
    (candidate) => candidate.username === username && candidate.password === password
  );

  if (!user) {
    return {
      error: "Неверный логин или пароль. Используй mock-аккаунты из текущей конфигурации."
    };
  }

  await createSession(user.username);
  redirect("/?section=study&mode=quiz");
}

export async function logoutAction() {
  await clearSession();
  redirect("/");
}
