"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { authClient } from "../../lib/auth-client";

export default function LoginForm({ next }: { next: string }) {
  const router = useRouter();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setBusy(true);
    try {
      const result = mode === "signup"
        ? await authClient.signUp.email({ name: name.trim(), email: email.trim(), password })
        : await authClient.signIn.email({ email: email.trim(), password });
      if (result.error) throw new Error(result.error.message || "Could not sign in.");
      router.replace(next);
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "Could not sign in. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#fffaf7] px-5 py-10 text-gray-900">
      <section className="w-full max-w-sm rounded-3xl bg-white p-6 shadow-lg shadow-orange-100">
        <Image src="/foove-text-logo.png" alt="Foove — Swipe. Discover. Eat." width={980} height={390} priority className="mx-auto mb-4 h-auto w-44" />
        <h1 className="mt-2 text-2xl font-bold">{mode === "signup" ? "Create your account" : "Welcome back"}</h1>
        <p className="mt-2 text-sm text-gray-600">{mode === "signup" ? "Register to save your food preferences and favorite dishes." : "Sign in to continue discovering food you’ll love."}</p>
        {mode === "signup" && (
          <ol className="mt-4 list-inside list-decimal space-y-1 rounded-xl bg-orange-50 p-3 text-xs leading-5 text-gray-700" aria-label="How to register">
            <li>Enter your name.</li>
            <li>Use an email address you can access.</li>
            <li>Create a password with at least 8 characters.</li>
            <li>Select Create account to finish registration.</li>
          </ol>
        )}
        <form onSubmit={submit} className="mt-6 space-y-4">
          {mode === "signup" && <label className="block text-sm font-medium">Name<input required autoComplete="name" value={name} onChange={(event) => setName(event.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-orange-500" /></label>}
          <label className="block text-sm font-medium">Email<input required type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-orange-500" /></label>
          <label className="block text-sm font-medium">Password<input required type="password" minLength={8} maxLength={128} autoComplete={mode === "signup" ? "new-password" : "current-password"} value={password} onChange={(event) => setPassword(event.target.value)} aria-describedby={mode === "signup" ? "signup-password-help" : undefined} className="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2.5 outline-none focus:border-orange-500" />{mode === "signup" && <span id="signup-password-help" className="mt-1 block text-xs font-normal text-gray-500">8–128 characters. Choose a password you haven’t used elsewhere.</span>}</label>
          {error && <p role="alert" className="text-sm text-rose-700">{error}</p>}
          <button disabled={busy} className="w-full rounded-xl bg-orange-500 py-3 font-semibold text-white disabled:opacity-60">{busy ? "Please wait…" : mode === "signup" ? "Create account" : "Sign in"}</button>
        </form>
        <button type="button" onClick={() => { setMode(mode === "signup" ? "signin" : "signup"); setError(""); }} className="mt-4 w-full text-sm text-purple-800">
          {mode === "signup" ? "Already have an account? Sign in" : "New to Foove? Create an account"}
        </button>
      </section>
    </main>
  );
}
