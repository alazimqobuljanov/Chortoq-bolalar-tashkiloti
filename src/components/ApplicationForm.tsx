"use client";

import { useState } from "react";
import { directions } from "@/lib/directions";
import type { ApplicationFormData } from "@/lib/types";
import Toast, { type ToastState } from "./Toast";

const STEPS = ["1. Shaxsiy", "2. Aloqa", "3. Yo'nalish"];

const EMPTY_FORM: ApplicationFormData = {
  ism: "",
  familiya: "",
  sharif: "",
  tugilganSana: "",
  jinsi: "",
  phone: "",
  mahalla: "",
  kocha: "",
  telegram: "",
  email: "",
  directionId: "",
};

export default function ApplicationForm() {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<ApplicationFormData>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [toast, setToast] = useState<ToastState>(null);

  function update<K extends keyof ApplicationFormData>(
    key: K,
    value: ApplicationFormData[K]
  ) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  function showToast(message: string, isError = false) {
    setToast({ message, isError });
    setTimeout(() => setToast(null), 3200);
  }

  function validateStep(current: number): boolean {
    if (current === 1) {
      if (!form.ism || !form.familiya || !form.tugilganSana || !form.jinsi) {
        showToast("Iltimos, * bilan belgilangan maydonlarni to'ldiring", true);
        return false;
      }
    }
    if (current === 2) {
      if (!form.phone || !form.mahalla || !form.kocha) {
        showToast("Iltimos, * bilan belgilangan maydonlarni to'ldiring", true);
        return false;
      }
    }
    return true;
  }

  function next() {
    if (!validateStep(step)) return;
    setStep((s) => Math.min(s + 1, 3));
  }

  function prev() {
    setStep((s) => Math.max(s - 1, 1));
  }

  async function handleSubmit() {
    if (!form.directionId) {
      showToast("Iltimos, bitta yo'nalishni tanlang", true);
      return;
    }

    setSubmitting(true);
    try {
      // Backend integratsiyasi: bu yerga Firestore addDoc(...) yoki o'z
      // API route'ingizga (masalan, /api/applications) POST so'rovi qo'shiladi.
      // Xavfsizlik nuqtai nazaridan, arizani serverga (Route Handler) orqali
      // yuborish va u yerda validatsiya qilish tavsiya etiladi.
      await new Promise((resolve) => setTimeout(resolve, 700));

      setSubmitted(true);
      showToast("✅ Arizangiz muvaffaqiyatli yuborildi!");
    } catch {
      showToast("Xatolik yuz berdi, qayta urinib ko'ring", true);
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="mx-auto max-w-xl rounded-card border border-sage-line bg-paper p-10 text-center">
        <div className="text-5xl">🎉</div>
        <h3 className="mt-4 font-display text-xl font-bold">
          Rahmat, {form.ism}!
        </h3>
        <p className="mt-2 text-ink-soft">
          Arizangiz qabul qilindi. Tez orada siz bilan{" "}
          {form.phone || "ko'rsatilgan raqam"} orqali bog&apos;lanamiz.
        </p>
        <button
          onClick={() => {
            setForm(EMPTY_FORM);
            setStep(1);
            setSubmitted(false);
          }}
          className="mt-6 rounded-full border border-sage-line px-6 py-3 font-bold"
        >
          Yangi ariza to&apos;ldirish
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-xl rounded-card border border-sage-line bg-paper p-8 sm:p-10">
      <Toast toast={toast} />

      <div className="flex gap-2">
        {STEPS.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 flex-1 rounded-full ${
              i + 1 <= step ? "bg-green" : "bg-sage-line"
            }`}
          />
        ))}
      </div>
      <div className="mt-3 flex justify-between text-xs font-bold text-ink-soft">
        {STEPS.map((label, i) => (
          <span key={label} className={i + 1 === step ? "text-green-deep" : ""}>
            {label}
          </span>
        ))}
      </div>

      {step === 1 && (
        <div className="mt-8 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Ism *">
              <input
                className="input"
                placeholder="Ali"
                value={form.ism}
                onChange={(e) => update("ism", e.target.value)}
              />
            </Field>
            <Field label="Familiya *">
              <input
                className="input"
                placeholder="Karimov"
                value={form.familiya}
                onChange={(e) => update("familiya", e.target.value)}
              />
            </Field>
            <Field label="Sharif (otasining ismi)">
              <input
                className="input"
                placeholder="Umarovich"
                value={form.sharif}
                onChange={(e) => update("sharif", e.target.value)}
              />
            </Field>
            <Field label="Tug'ilgan sana *">
              <input
                type="date"
                className="input"
                value={form.tugilganSana}
                onChange={(e) => update("tugilganSana", e.target.value)}
              />
            </Field>
          </div>

          <Field label="Jinsi *">
            <div className="flex gap-3">
              {(["O'g'il bola", "Qiz bola"] as const).map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => update("jinsi", g)}
                  className={`flex-1 rounded-xl border px-4 py-3 font-semibold transition-colors ${
                    form.jinsi === g
                      ? "border-green bg-[#E9F2E7] text-green-deep"
                      : "border-sage-line"
                  }`}
                >
                  {g}
                </button>
              ))}
            </div>
          </Field>

          <div className="flex justify-end pt-2">
            <button onClick={next} className="btn-primary">
              Keyingi →
            </button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="mt-8 space-y-5">
          <Field label="Telefon raqami *">
            <input
              type="tel"
              className="input"
              placeholder="+998 90 123 45 67"
              value={form.phone}
              onChange={(e) => update("phone", e.target.value)}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Mahalla *">
              <input
                className="input"
                placeholder="Mahalla nomi"
                value={form.mahalla}
                onChange={(e) => update("mahalla", e.target.value)}
              />
            </Field>
            <Field label="Ko'cha *">
              <input
                className="input"
                placeholder="Ko'cha nomi"
                value={form.kocha}
                onChange={(e) => update("kocha", e.target.value)}
              />
            </Field>
          </div>
          <Field label="Telegram (ixtiyoriy)">
            <input
              className="input"
              placeholder="@username"
              value={form.telegram}
              onChange={(e) => update("telegram", e.target.value)}
            />
          </Field>
          <Field label="Email (ixtiyoriy)">
            <input
              type="email"
              className="input"
              placeholder="email@example.com"
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </Field>

          <div className="flex justify-between pt-2">
            <button onClick={prev} className="btn-outline">
              ← Orqaga
            </button>
            <button onClick={next} className="btn-primary">
              Keyingi →
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="mt-8">
          <div className="grid gap-3 sm:grid-cols-2">
            {directions.map((dir) => (
              <button
                key={dir.id}
                type="button"
                onClick={() => update("directionId", dir.id)}
                className={`flex items-center gap-3 rounded-xl border p-4 text-left transition-colors ${
                  form.directionId === dir.id
                    ? "border-green bg-[#E9F2E7]"
                    : "border-sage-line"
                }`}
              >
                <span className="text-xl" aria-hidden>
                  {dir.icon}
                </span>
                <span className="text-sm font-semibold">{dir.title}</span>
              </button>
            ))}
          </div>

          <div className="mt-6 flex justify-between">
            <button onClick={prev} className="btn-outline">
              ← Orqaga
            </button>
            <button
              onClick={handleSubmit}
              disabled={submitting}
              className="btn-primary disabled:opacity-60"
            >
              {submitting ? "Yuborilmoqda…" : "Arizani yuborish ✓"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </span>
      {children}
    </label>
  );
}
