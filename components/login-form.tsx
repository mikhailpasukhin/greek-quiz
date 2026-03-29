"use client";

import { useActionState } from "react";
import { useFormStatus } from "react-dom";
import { loginAction, type LoginFormState } from "../app/actions";

const initialState: LoginFormState = {
  error: null
};

function SubmitButton() {
  const { pending } = useFormStatus();

  return (
    <button className="primary-button auth-submit" type="submit" disabled={pending}>
      {pending ? "Входим..." : "Войти"}
    </button>
  );
}

export function LoginForm() {
  const [state, formAction] = useActionState(loginAction, initialState);

  return (
    <form className="panel auth-panel" action={formAction}>
      <div className="eyebrow">Авторизация</div>
      <h2>Вход в учебный кабинет</h2>
      <p className="summary">
        Пока всё работает на моках в JSON. После входа будут доступны статистика, списки слов
        и раздел обучения с быстрым квизом.
      </p>
      <label className="field">
        <span>Логин</span>
        <input name="username" type="text" autoComplete="username" placeholder="mp или user" required />
      </label>
      <label className="field">
        <span>Пароль</span>
        <input
          name="password"
          type="password"
          autoComplete="current-password"
          placeholder="Введите пароль"
          required
        />
      </label>
      {state.error ? <p className="form-error">{state.error}</p> : null}
      <SubmitButton />
      <div className="credentials-hint">
        <strong>Mock users</strong>
        <span>
          <code>mp / 123qweASD</code>
        </span>
        <span>
          <code>user / 123456qwerty</code>
        </span>
      </div>
    </form>
  );
}
