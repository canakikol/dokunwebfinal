"use client";

import { useActionState } from "react";
import { login } from "@/app/admin/actions";

export function LoginForm() {
  const [error, action, pending] = useActionState(login, null);
  return (
    <form action={action}>
      <label>
        Kullanıcı adı
        <input name="username" autoComplete="username" autoCapitalize="none" required />
      </label>
      <label>
        Şifre
        <input name="password" type="password" autoComplete="current-password" required />
      </label>
      {error && (
        <p className="formerr" role="alert">
          {error}
        </p>
      )}
      <button className="b p" disabled={pending}>
        {pending ? "Giriş yapılıyor…" : "Giriş Yap"}
      </button>
    </form>
  );
}
