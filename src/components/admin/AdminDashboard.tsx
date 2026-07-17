"use client";

import { useEffect, useState } from "react";
import { db, isFirebaseConfigured } from "@/lib/firebase";
import { clearAdminSession } from "./AdminLogin";

type Application = {
  id: string;
  ism: string;
  familiya: string;
  phone: string;
  direction: string;
  status: "Kutilmoqda" | "Qabul qilindi" | "Rad etildi";
  date: string;
};

const DEMO_APPLICATIONS: Application[] = [
  {
    id: "demo-1",
    ism: "Ali",
    familiya: "Karimov",
    phone: "+998 90 123 45 67",
    direction: "Ustoz AI",
    status: "Kutilmoqda",
    date: "2026-07-14",
  },
  {
    id: "demo-2",
    ism: "Zilola",
    familiya: "Rashidova",
    phone: "+998 91 234 56 78",
    direction: "Qizlar akademiyasi",
    status: "Qabul qilindi",
    date: "2026-07-12",
  },
  {
    id: "demo-3",
    ism: "Sardor",
    familiya: "Yusupov",
    phone: "+998 93 345 67 89",
    direction: "Jasorat",
    status: "Kutilmoqda",
    date: "2026-07-10",
  },
];

export default function AdminDashboard() {
  const [applications, setApplications] =
    useState<Application[]>(DEMO_APPLICATIONS);
  const [usingDemoData, setUsingDemoData] = useState(true);

  useEffect(() => {
    if (!isFirebaseConfigured || !db) return;

    // Firestore ulangan bo'lsa, real vaqtda "applications" to'plamini o'qiydi.
    // Import dinamik qilingan, chunki bu kod faqat brauzerda ishlaydi.
    let unsubscribe: (() => void) | undefined;

    import("firebase/firestore").then(
      ({ collection, onSnapshot, orderBy, query }) => {
        const q = query(collection(db!, "applications"), orderBy("date", "desc"));
        unsubscribe = onSnapshot(q, (snap) => {
          if (snap.empty) return;
          setApplications(
            snap.docs.map((d) => ({ id: d.id, ...(d.data() as object) }) as Application)
          );
          setUsingDemoData(false);
        });
      }
    );

    return () => unsubscribe?.();
  }, []);

  const pending = applications.filter((a) => a.status === "Kutilmoqda").length;

  function logout() {
    clearAdminSession();
    window.location.reload();
  }

  return (
    <div className="min-h-screen bg-bg">
      <header className="sticky top-0 z-10 flex items-center justify-between border-b border-sage-line bg-paper px-6 py-4">
        <div className="font-display font-bold text-green-deep">
          Admin panel
        </div>
        <button onClick={logout} className="btn-outline text-sm">
          Chiqish ⏻
        </button>
      </header>

      <main className="shell py-10">
        {usingDemoData && (
          <div className="mb-8 rounded-xl border border-gold/40 bg-gold-soft px-5 py-3 text-sm font-semibold text-green-deep">
            {isFirebaseConfigured
              ? "Firestore'da hali ma'lumot topilmadi — namunaviy (demo) ma'lumotlar ko'rsatilmoqda."
              : "Firebase ulanmagan — namunaviy (demo) ma'lumotlar ko'rsatilmoqda. .env.local ni sozlang."}
          </div>
        )}

        <div className="grid gap-5 sm:grid-cols-3">
          <StatCard label="Jami arizalar" value={applications.length} />
          <StatCard label="Kutilayotgan arizalar" value={pending} />
          <StatCard label="Yo'nalishlar soni" value={9} />
        </div>

        <div className="mt-10 overflow-x-auto rounded-card border border-sage-line bg-paper">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-bg text-xs font-bold uppercase text-ink-soft">
              <tr>
                <th className="px-5 py-3">Ism</th>
                <th className="px-5 py-3">Telefon</th>
                <th className="px-5 py-3">Yo&apos;nalish</th>
                <th className="px-5 py-3">Sana</th>
                <th className="px-5 py-3">Holat</th>
              </tr>
            </thead>
            <tbody>
              {applications.map((a) => (
                <tr key={a.id} className="border-t border-sage-line">
                  <td className="px-5 py-3 font-semibold">
                    {a.ism} {a.familiya}
                  </td>
                  <td className="px-5 py-3">{a.phone}</td>
                  <td className="px-5 py-3">{a.direction}</td>
                  <td className="px-5 py-3">{a.date}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-bold ${
                        a.status === "Qabul qilindi"
                          ? "bg-[#E9F2E7] text-green-deep"
                          : a.status === "Rad etildi"
                          ? "bg-red-100 text-red-700"
                          : "bg-gold-soft text-green-deep"
                      }`}
                    >
                      {a.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}

function StatCard({ label, value }: { label: string; value: number }) {
  return (
    <div className="rounded-card border border-sage-line bg-paper p-6">
      <div className="font-display text-3xl font-extrabold text-green-deep">
        {value}
      </div>
      <div className="mt-1 text-sm text-ink-soft">{label}</div>
    </div>
  );
}
