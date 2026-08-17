"use client";

import Link from "next/link";
import { Lock } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { levels } from "@/lib/levels";
import { useAcademyStore } from "@/lib/store";

export default function LearnPage() {
  const currentLevel = useAcademyStore((s) => s.currentLevel);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">Learning Path</h1>
        <p className="mt-2 max-w-3xl leading-7 text-neutral-400">Nine core levels move from basic contract rights to income strategy, with a bonus trend-reading module available anytime.</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {levels.map((level) => {
          const isBonus = level.id === 10;
          const locked = !isBonus && level.id > currentLevel;
          return (
          <Card key={level.id} className={`border-l-4 transition hover:-translate-y-1 ${locked ? "opacity-70" : ""} ${isBonus ? "border-l-amber-400 border-amber-400/50 bg-amber-500/10" : "border-l-blue-500"}`}>
            <div className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="mb-3 flex items-center justify-between gap-3">
                  <div className={isBonus ? "text-sm font-semibold text-amber-300" : "text-sm text-blue-300"}>{isBonus ? "Bonus" : `Level ${level.id}`}</div>
                  {locked && <Lock size={18} className="text-neutral-500" />}
                </div>
                <CardTitle>{level.title}</CardTitle>
                <p className="mt-2 text-sm leading-6 text-neutral-400">{level.subtitle}</p>
              </div>
              <Link href={`/learn/${level.id}`}><Button className="w-full" disabled={locked}>Open</Button></Link>
            </div>
          </Card>
        );
        })}
      </div>
    </div>
  );
}
