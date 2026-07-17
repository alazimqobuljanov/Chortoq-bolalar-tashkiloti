"use client";

import { useState, type FormEvent } from "react";

const SESSION_KEY = "bolalarHarakatiAdminSession";

/**
 * ⚠️ XAVFSIZLIK HAQIDA MUHIM ESLATMA
 * ------------------------------------------------------------------
 * Bu forma faqat DEMO/UI namoyishi uchun. Login tekshiruvi butunlay
 * brauzer tomonida (client-side) bo'lgani sababli, u haqiqiy himoya
 * VAZIFASINI BAJARMAYDI — har qanday kishi Developer Tools orqali
 * buni chetlab o'tishi mumkin.
 *
 * Production uchun tavsiya etilgan yechim:
 *   1. Firebase Authentication (yoki NextAuth.js) bilan haqiqiy login.
 *   2. Firestore Security Rules — faqat autentifikatsiyadan o'tgan
 *      admin foydalanuvchi arizalar/foydalanuvchilar to'plamlarini
 *      o'qiy/yoza olishi kerak.
 *   3. Maxfiy parollarni hech qachon frontend kodida saqlamang.
 *
 * Qo'llanma: README.md, "Xavfsizlik" bo'limi.
 */
export default function AdminLogin({ onSuccess }: { onSuccess: () => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  function handleSubmit(e: FormEvent) {
    e.preventDefault();

    const demoUser = process.env.NEXT_PUBLIC_ADMIN_DEMO_USER ?? "admin";
    const demoPass = process.env.NEXT_PUBLIC_ADMIN_DEMO_PASS ?? "";

    if (!demoPass) {
      setError(
        "Demo admin paroli sozlanmagan. .env.local faylida NEXT_PUBLIC_ADMIN_DEMO_PASS ni belgilang."
      );
      return;
    }

    if (username === demoUser && password === demoPass) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setError("");
      onSuccess();
    } else {
      setError("Login yoki parol noto'g'ri");
    }
  }

  return (
    <div className="grid min-h-screen place-items-center bg-bg px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-card border border-sage-line bg-paper p-8"
      >
        <div className="mb-6 text-center">
          <div
            className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-2xl text-2xl"
            style={{ background: "linear-gradient(135deg,#1F7A4D,#143C2B)" }}
            aria-hidden
          >
            🌿
          </div>
          <h1 className="font-display text-lg font-bold">Admin panel</h1>
          <p className="text-sm text-ink-soft">Bolalar Harakati — Chortoq</p>
        </div>

        <label className="mb-4 block">
          <span className="mb-1.5 block text-sm font-semibold">Login</span>
          <input
            className="input"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            autoComplete="username"
          />
        </label>

        <label className="mb-2 block">
          <span className="mb-1.5 block text-sm font-semibold">Parol</span>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              className="input pr-12"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
            <button
              type="button"
              onClick={() => setShowPassword((s) => !s)}
              aria-label="Parolni ko'rsatish/yashirish"
              className="absolute right-3 top-1/2 -translate-y-1/2 text-lg"
            >
              👁️
            </button>
          </div>
        </label>

        {error && (
          <p role="alert" className="mb-4 text-sm font-semibold text-red-600">
            {error}
          </p>
        )}

        <button type="submit" className="btn-primary w-full justify-center">
          Kirish →
        </button>
      </form>
    </div>
  );
}

export function hasAdminSession(): boolean {
  if (typeof window === "undefined") return false;
  return sessionStorage.getItem(SESSION_KEY) === "1";
}

export function clearAdminSession(): void {
  sessionStorage.removeItem(SESSION_KEY);
}
