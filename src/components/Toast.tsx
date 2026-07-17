"use client";

export type ToastState = { message: string; isError?: boolean } | null;

export default function Toast({ toast }: { toast: ToastState }) {
  if (!toast) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-full px-6 py-3.5 text-sm font-bold text-white shadow-xl transition-opacity ${
        toast.isError ? "bg-red-600" : "bg-green-deep"
      }`}
    >
      {toast.message}
    </div>
  );
}
