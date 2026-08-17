"use client";

import { useState } from "react";
import { Filter, Lock, Sparkles } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { glossaryTerms } from "@/lib/glossary";
import { levels } from "@/lib/levels";
import { useAcademyStore } from "@/lib/store";

export default function GlossaryPage() {
  const [level, setLevel] = useState(0);
  const unlocked = useAcademyStore((s) => s.unlockedTerms);
  const terms = glossaryTerms.filter((t) => level === 0 || t.level === level);
  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">Glossary Inventory</h1>
          <p className="mt-2 max-w-3xl leading-7 text-neutral-400">Collect terms by completing lessons or tapping highlighted words.</p>
        </div>
        <label className="relative">
          <Filter size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-blue-300" />
          <select className="focus-ring w-full min-w-44 rounded-md border border-white/10 bg-black py-3 pl-9 pr-3 text-sm sm:w-auto" value={level} onChange={(e) => setLevel(Number(e.target.value))}>
            <option value={0}>All levels</option>
            {levels.map((l) => <option key={l.id} value={l.id}>{l.id === 10 ? "Bonus" : `Level ${l.id}`}</option>)}
          </select>
        </label>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {terms.map((term) => {
          const open = unlocked.includes(term.slug);
          const color = term.difficulty === "easy" ? "text-emerald-300" : term.difficulty === "medium" ? "text-yellow-300" : "text-red-300";
          return (
            <Card key={term.slug} className={`min-h-48 transition hover:-translate-y-1 ${open ? "border-blue-400/25" : "opacity-70"}`}>
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs text-neutral-500">Level {term.level}</div>
                  <CardTitle>{open ? term.name : "Locked Term"}</CardTitle>
                </div>
                {open ? <Sparkles size={20} className="text-blue-300" /> : <Lock size={20} className="text-neutral-500" />}
              </div>
              <div className={`mt-2 text-xs font-semibold uppercase ${color}`}>{term.difficulty}</div>
              <p className="mt-3 text-sm leading-6 text-neutral-300">{open ? term.definition : `Complete Level ${term.level} to unlock.`}</p>
              {open && <p className="mt-3 text-xs text-neutral-500">{term.analogy}</p>}
            </Card>
          );
        })}
      </div>
    </div>
  );
}
