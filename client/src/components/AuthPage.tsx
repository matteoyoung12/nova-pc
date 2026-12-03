import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail } from "lucide-react";
import { useState, type FormEvent } from "react";
import type { ApiErrorResponse } from "../types";

export function AuthPage({ mode }: { mode: "login" | "register" }) {
  const register = mode === "register",
    [show, setShow] = useState(false),
    [form, setForm] = useState({ name: "", email: "", password: "" }),
    [error, setError] = useState(""),
    [pending, setPending] = useState(false);
  const submit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setError("");
    try {
      const response = await fetch(
          `/api/auth/${register ? "register" : "login"}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(
              register ? form : { email: form.email, password: form.password },
            ),
          },
        ),
        data: ApiErrorResponse = await response.json();
      if (!response.ok)
        throw new Error(data.error?.message || "Ошибка авторизации.");
      location.assign("/account");
    } catch (reason) {
      setError(
        reason instanceof Error ? reason.message : "Ошибка авторизации.",
      );
    } finally {
      setPending(false);
    }
  };
  return (
    <main className="fui-grid grid min-h-screen place-items-center px-5 py-10 text-white">
      <section className="w-full max-w-md border border-cyan-300/25 bg-[#08111f]/95 p-7 shadow-[0_0_60px_rgba(34,211,238,.1)]">
        <a
          href="/"
          className="flex items-center gap-2 font-mono text-[10px] text-slate-500 hover:text-cyan-200"
        >
          <ArrowLeft size={14} />В МАГАЗИН
        </a>
        <p className="mt-10 font-mono text-[10px] tracking-[.3em] text-cyan-300">
          NOVA // IDENTITY
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold">
          {register ? "СОЗДАТЬ ID." : "ВХОД В СИСТЕМУ."}
        </h1>
        <p className="mt-3 text-sm leading-6 text-slate-400">
          {register
            ? "Сохраняйте сборки и управляйте ими в личном кабинете."
            : "Продолжите работу со своими конфигурациями."}
        </p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          {register && (
            <label className="block font-mono text-[10px] text-slate-500">
              ИМЯ
              <input
                required
                minLength={2}
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="mt-2 w-full border border-white/10 bg-black/25 px-4 py-3 font-sans text-sm text-white outline-none focus:border-cyan-300"
              />
            </label>
          )}
          <label className="block font-mono text-[10px] text-slate-500">
            EMAIL
            <span className="mt-2 flex border border-white/10 bg-black/25 px-4 focus-within:border-cyan-300">
              <Mail size={16} className="mr-3 self-center text-cyan-300" />
              <input
                required
                type="email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full bg-transparent py-3 font-sans text-sm text-white outline-none"
              />
            </span>
          </label>
          <label className="block font-mono text-[10px] text-slate-500">
            ПАРОЛЬ
            <span className="mt-2 flex border border-white/10 bg-black/25 px-4 focus-within:border-cyan-300">
              <LockKeyhole
                size={16}
                className="mr-3 self-center text-cyan-300"
              />
              <input
                required
                minLength={8}
                type={show ? "text" : "password"}
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                className="w-full bg-transparent py-3 font-sans text-sm text-white outline-none"
              />
              <button
                type="button"
                onClick={() => setShow(!show)}
                aria-label={show ? "Скрыть пароль" : "Показать пароль"}
              >
                {show ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </span>
          </label>
          {error && (
            <p className="border border-rose-300/30 bg-rose-300/10 p-3 text-sm text-rose-100">
              {error}
            </p>
          )}
          <button
            disabled={pending}
            className="flex w-full items-center justify-between bg-cyan-300 px-4 py-3.5 font-mono text-xs font-bold text-slate-950 disabled:opacity-60"
          >
            {pending ? "ПРОВЕРКА…" : register ? "СОЗДАТЬ АККАУНТ" : "ВОЙТИ"}
            <span>→</span>
          </button>
        </form>
        <p className="mt-6 font-mono text-[10px] text-slate-500">
          {register ? "Уже есть аккаунт?" : "Нет аккаунта?"}{" "}
          <a href={register ? "/login" : "/register"} className="text-cyan-300">
            {register ? "ВОЙТИ" : "СОЗДАТЬ ID"}
          </a>
        </p>
      </section>
    </main>
  );
}
