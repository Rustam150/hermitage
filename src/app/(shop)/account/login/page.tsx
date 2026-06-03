"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [error, setError] = useState("");
  const callbackUrl = searchParams.get("callbackUrl") ?? "/account";

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await signIn("credentials", {
      email: form.get("email"),
      password: form.get("password"),
      redirect: false,
    });
    if (res?.error) {
      setError("Неверный email или пароль");
      return;
    }
    router.push(callbackUrl);
    router.refresh();
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 space-y-4">
      <input name="email" type="email" required placeholder="Email" className="w-full rounded border px-3 py-2 text-sm" />
      <input name="password" type="password" required placeholder="Пароль" className="w-full rounded border px-3 py-2 text-sm" />
      {error && <p className="text-sm text-red-600">{error}</p>}
      <button type="submit" className="w-full rounded-full bg-stone-900 py-3 text-sm text-white">
        Войти
      </button>
    </form>
  );
}

export default function LoginPage() {
  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-serif text-3xl text-center">Вход</h1>
      <Suspense fallback={<p className="mt-8 text-center text-sm">Загрузка...</p>}>
        <LoginForm />
      </Suspense>
      <p className="mt-4 text-center text-sm text-stone-500">
        Нет аккаунта?{" "}
        <Link href="/account/register" className="underline">
          Регистрация
        </Link>
      </p>
    </div>
  );
}
