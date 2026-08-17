"use client";

import { useState } from "react";
import { termByName } from "@/lib/glossary";
import { useAcademyStore } from "@/lib/store";

export function TermTooltip({ term, children }: { term: string; children?: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  const data = termByName(term);
  const unlockTerms = useAcademyStore((s) => s.unlockTerms);
  if (!data) return <span>{children ?? term}</span>;
  return (
    <span className="relative inline-block">
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          unlockTerms([data.slug]);
        }}
        className="focus-ring rounded text-blue-300 underline decoration-blue-300/80 decoration-dotted underline-offset-4 transition hover:text-blue-200"
      >
        {children ?? data.name}
      </button>
      {open && (
        <span className="absolute left-0 top-full z-20 mt-2 block w-72 rounded-md border border-blue-400/30 bg-neutral-950 p-3 text-left text-sm shadow-2xl shadow-black/60">
          <strong className="block text-white">{data.name}</strong>
          <span className="mt-1 block text-neutral-300">{data.definition}</span>
          <span className="mt-2 block text-xs text-neutral-500">{data.analogy}</span>
        </span>
      )}
    </span>
  );
}
