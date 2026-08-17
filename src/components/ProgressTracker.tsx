"use client";

import Link from "next/link";
import { levels } from "@/lib/levels";
import { useAcademyStore } from "@/lib/store";

export function ProgressTracker() {
  const currentLevel = useAcademyStore((s) => s.currentLevel);
  return (
    <div className="sticky top-0 z-30 border-b border-white/10 bg-[#0a0a0a]/90 px-4 py-3 shadow-lg shadow-black/20 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-2 overflow-x-auto">
        {levels.map((level) => (
          <Link key={level.id} href={`/learn/${level.id}`} className={`focus-ring h-2 min-w-12 flex-1 rounded-full transition hover:brightness-125 active:scale-95 sm:min-w-16 ${level.id === 10 ? "bg-amber-400/80" : level.id <= currentLevel ? "bg-accent" : "bg-white/10"}`} title={level.title}>
            <span className="sr-only">{level.id === 10 ? "Bonus" : `Level ${level.id}`}</span>
          </Link>
        ))}
      </div>
    </div>
  );
}
