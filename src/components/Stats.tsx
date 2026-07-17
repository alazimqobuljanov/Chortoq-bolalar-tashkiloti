"use client";

import { useEffect, useRef, useState } from "react";

type Stat = { target: number; suffix: string; label: string };

const STATS: Stat[] = [
  { target: 10000, suffix: "+", label: "Qamrab olingan yoshlar" },
  { target: 100, suffix: "+", label: "O'tkazilgan tadbirlar" },
  { target: 504, suffix: "", label: "Faol a'zolar" },
  { target: 5, suffix: "", label: "Rivojlanish yo'nalishi" },
];

function useCountUp(target: number, active: boolean, duration = 1400) {
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!active) return;
    let raf = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(target * eased));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, target, duration]);

  return value;
}

function StatCard({ stat }: { stat: Stat }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(false);
  const value = useCountUp(stat.target, active);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry?.isIntersecting) {
          setActive(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="text-center text-white">
      <div className="font-display text-4xl font-extrabold sm:text-5xl">
        {value.toLocaleString("en-US")}
        {stat.suffix}
      </div>
      <div className="mt-2 text-sm text-white/70">{stat.label}</div>
    </div>
  );
}

export default function Stats() {
  return (
    <section
      id="stats"
      style={{
        background:
          "linear-gradient(120deg, #143C2B, #1F7A4D 130%)",
      }}
    >
      <div className="shell grid grid-cols-2 gap-8 py-16 sm:grid-cols-4">
        {STATS.map((s) => (
          <StatCard key={s.label} stat={s} />
        ))}
      </div>
    </section>
  );
}
