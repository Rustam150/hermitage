"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: form.get("name"),
        email: form.get("email"),
        phone: form.get("phone"),
        password: form.get("password"),
      }),
    });
    if (!res.ok) {
      const data = await res.json();
      setError(data.error ?? "Ошибка регистрации");
      return;
    }
    router.push("/account/login");
  }

  return (
    <div className="mx-auto max-w-md px-4 py-16">
      <h1 className="font-serif text-3xl text-center">Регистрация</h1>
      <form onSubmit={onSubmit} className="mt-8 space-y-4">
        <input name="name" required placeholder="Имя" className="w-full rounded border px-3 py-2 text-sm" />
        <input name="email" type="email" required placeholder="Email" className="w-full rounded border px-3 py-2 text-sm" />
        <input name="phone" placeholder="Телефон" className="w-full rounded border px-3 py-2 text-sm" />
        <input name="password" type="password" required minLength={6} placeholder="Пароль" className="w-full rounded border px-3 py-2 text-sm" />
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button type="submit" className="w-full rounded-full bg-stone-900 py-3 text-sm text-white">
          Зарегистрироваться
        </button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link href="/account/login" className="underline">Уже есть аккаунт</Link>
      </p>
    </div>
  );
}
