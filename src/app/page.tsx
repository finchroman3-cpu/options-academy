"use client";

import Link from "next/link";
import { ArrowRight, CheckCircle2, Lock } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { levels } from "@/lib/levels";
import { useAcademyStore } from "@/lib/store";

export default function HomePage() {
  const currentLevel = useAcademyStore((s) => s.currentLevel);
  const completed = useAcademyStore((s) => s.completedLessons);
  const scores = useAcademyStore((s) => s.quizScores);
  const coreLevelCount = levels.filter((level) => level.id !== 10).length;
  const continueLabel = currentLevel === 10 ? "Continue Bonus" : `Continue Level ${currentLevel}`;
  return (
    <div className="space-y-8">
      <section className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr]">
        <div>
          <p className="text-sm font-semibold uppercase tracking-widest text-blue-300">Mock trading, real mechanics</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-white sm:text-5xl">Options Trading Academy</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-neutral-300">Learn options from first principles through deep ITM LEAPS using payoff diagrams, quizzes, walk-forward scenarios, and strategy construction.</p>
          <Link href={`/learn/${currentLevel}`} className="mt-6 inline-block w-full sm:w-auto"><Button className="w-full sm:w-auto">{continueLabel}<ArrowRight size={18} /></Button></Link>
        </div>
        <Card className="border-blue-400/20 bg-blue-500/5">
          <CardTitle>Account Progress</CardTitle>
          <div className="mt-4 space-y-3 text-sm">
            <div className="flex justify-between"><span>Current level</span><strong className="text-white">{Math.min(currentLevel, coreLevelCount)}/{coreLevelCount}</strong></div>
            <div className="flex justify-between"><span>Lessons complete</span><strong className="text-white">{completed.length}</strong></div>
            <div className="flex justify-between"><span>Quiz scores saved</span><strong className="text-white">{Object.keys(scores).length}</strong></div>
          </div>
        </Card>
      </section>
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {levels.map((level) => {
          const done = level.lessons.filter((l) => completed.includes(l.id)).length;
          const isBonus = level.id === 10;
          const locked = !isBonus && level.id > currentLevel;
          const pct = (done / level.lessons.length) * 100;
          return (
            <Card key={level.id} className={`group relative overflow-hidden border-l-4 transition duration-200 hover:-translate-y-1 hover:border-blue-400/60 hover:shadow-blue-950/30 ${locked ? "opacity-70" : ""} ${isBonus ? "border-l-amber-400 border-amber-400/50 bg-amber-500/10 hover:border-amber-300/70" : "border-l-blue-500"}`}>
              <div className={`absolute inset-x-0 top-0 h-px ${isBonus ? "bg-gradient-to-r from-amber-300/80 via-amber-500/20 to-transparent" : "bg-gradient-to-r from-blue-300/70 via-blue-500/20 to-transparent"}`} />
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full border text-sm font-bold ${isBonus ? "border-amber-300/40 bg-amber-400/15 text-amber-200" : "border-blue-300/40 bg-blue-500/15 text-blue-100"}`}>
                    {isBonus ? "B" : level.id}
                  </div>
                  <div>
                    <div className={isBonus ? "flex items-center gap-2 text-sm font-semibold text-amber-300" : "text-sm text-blue-300"}>{isBonus ? <><span>Bonus</span><span className="rounded-full bg-amber-400/15 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-amber-200">Bonus</span></> : `Level ${level.id}`}</div>
                    <CardTitle>{level.title}</CardTitle>
                  </div>
                </div>
                {locked ? <Lock size={20} className="text-neutral-500" /> : <CheckCircle2 size={20} className={isBonus ? "text-amber-300" : "text-emerald-400"} />}
              </div>
              <p className="mt-4 min-h-12 text-sm leading-6 text-neutral-400">{level.subtitle}</p>
              <div className="mt-4 h-2.5 rounded-full bg-white/10"><div className={`h-2.5 rounded-full transition-all ${isBonus ? "bg-amber-400" : "bg-accent"}`} style={{ width: `${pct}%` }} /></div>
              <div className="mt-3 flex items-center justify-between text-xs text-neutral-500">
                <span>{done}/{level.lessons.length} lessons</span>
                <span>Best quiz: {scores[level.quizId] ?? 0}%</span>
              </div>
              <Link href={`/learn/${level.id}`} className="mt-4 inline-block w-full"><Button disabled={locked} className={isBonus ? "w-full bg-amber-500 text-black hover:bg-amber-400" : "w-full"}>Open</Button></Link>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
