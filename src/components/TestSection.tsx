"use client";

import { useMemo, useState } from "react";
import { quizQuestions } from "@/lib/quiz";
import { getDirectionById } from "@/lib/directions";

type Stage = "start" | "question" | "result";

export default function TestSection() {
  const [stage, setStage] = useState<Stage>("start");
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);

  const total = quizQuestions.length;
  const currentQuestion = quizQuestions[step];

  const result = useMemo(() => {
    if (stage !== "result") return null;

    const tally = new Map<string, number>();
    for (const directionId of answers) {
      tally.set(directionId, (tally.get(directionId) ?? 0) + 1);
    }

    const ranked = [...tally.entries()].sort((a, b) => b[1] - a[1]);
    const [topId, topCount] = ranked[0] ?? ["", 0];
    const percent = Math.round((topCount / total) * 100);

    return {
      direction: getDirectionById(topId),
      percent,
      ranked: ranked.slice(0, 3).map(([id, count]) => ({
        direction: getDirectionById(id),
        percent: Math.round((count / total) * 100),
      })),
    };
  }, [stage, answers, total]);

  function start() {
    setAnswers([]);
    setStep(0);
    setStage("question");
  }

  function selectOption(directionId: string) {
    const next = [...answers];
    next[step] = directionId;
    setAnswers(next);

    if (step + 1 < total) {
      setStep(step + 1);
    } else {
      setStage("result");
    }
  }

  function back() {
    if (step === 0) {
      setStage("start");
    } else {
      setStep(step - 1);
    }
  }

  function restart() {
    setAnswers([]);
    setStep(0);
    setStage("start");
  }

  return (
    <section
      id="test"
      className="py-24 text-white"
      style={{ background: "linear-gradient(135deg, #143C2B, #0F2C20)" }}
    >
      <div className="shell">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-[#E3F0D8]">
            Qiziqish testi
          </span>
          <h2 className="mt-5 font-display text-3xl font-extrabold sm:text-4xl">
            O&apos;zingizga mos yo&apos;nalishni toping
          </h2>
          <p className="mt-4 text-white/70">
            {total} ta savolga javob bering — sizga eng mos yo&apos;nalishni
            aniqlaymiz.
          </p>
        </div>

        <div className="mx-auto mt-12 max-w-xl rounded-card bg-white p-8 text-ink sm:p-10">
          {stage === "start" && (
            <div className="text-center">
              <h3 className="font-display text-xl font-bold">
                Testni boshlashga tayyormisiz?
              </h3>
              <p className="mt-3 text-ink-soft">
                Bir necha daqiqa vaqt ajrating — natija sizga mos
                yo&apos;nalish va foiz ko&apos;rinishida taqdim etiladi.
              </p>
              <button
                onClick={start}
                className="mt-6 rounded-full bg-green-deep px-7 py-3.5 font-bold text-white"
              >
                Testni boshlash →
              </button>
            </div>
          )}

          {stage === "question" && currentQuestion && (
            <div>
              <div className="flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-bg">
                  <div
                    className="h-full rounded-full bg-green transition-all"
                    style={{ width: `${((step + 1) / total) * 100}%` }}
                  />
                </div>
                <span className="whitespace-nowrap text-sm font-semibold text-ink-soft">
                  {step + 1} / {total}
                </span>
              </div>

              <div className="mt-6 text-xs font-bold uppercase tracking-wide text-gold">
                Savol {step + 1}
              </div>
              <h3 className="mt-2 font-display text-xl font-bold">
                {currentQuestion.question}
              </h3>

              <div className="mt-6 space-y-3">
                {currentQuestion.options.map((opt) => (
                  <button
                    key={opt.label}
                    onClick={() => selectOption(opt.directionId)}
                    className="w-full rounded-xl border border-sage-line px-5 py-4 text-left font-medium transition-colors hover:border-green hover:bg-[#E9F2E7]"
                  >
                    {opt.label}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <button
                  onClick={back}
                  className="rounded-full border border-sage-line px-5 py-2.5 text-sm font-bold"
                >
                  ← Orqaga
                </button>
              </div>
            </div>
          )}

          {stage === "result" && result?.direction && (
            <div>
              <div className="flex items-center gap-4">
                <div className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-[#E9F2E7] text-3xl">
                  {result.direction.icon}
                </div>
                <div>
                  <div className="font-display text-3xl font-extrabold text-green-deep">
                    {result.percent}%
                  </div>
                  <div className="font-bold">{result.direction.title}</div>
                </div>
              </div>

              <div className="mt-6 space-y-3">
                {result.ranked.map(
                  (r) =>
                    r.direction && (
                      <div key={r.direction.id}>
                        <div className="mb-1 flex justify-between text-sm font-semibold">
                          <span>{r.direction.title}</span>
                          <span>{r.percent}%</span>
                        </div>
                        <div className="h-2 overflow-hidden rounded-full bg-bg">
                          <div
                            className="h-full rounded-full bg-green"
                            style={{ width: `${r.percent}%` }}
                          />
                        </div>
                      </div>
                    )
                )}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={`#ariza`}
                  className="rounded-full bg-gold px-6 py-3 font-bold text-green-deep"
                >
                  📋 Ariza topshirish
                </a>
                <button
                  onClick={restart}
                  className="rounded-full border border-sage-line px-6 py-3 font-bold"
                >
                  ↺ Qayta topshirish
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
