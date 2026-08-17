"use client";

import { useEffect, useState } from "react";

export function GlossaryBadge({ terms }: { terms: string[] }) {
  const [show, setShow] = useState(false);
  useEffect(() => {
    if (!terms.length) return;
    setShow(true);
    const t = window.setTimeout(() => setShow(false), 2200);
    return () => window.clearTimeout(t);
  }, [terms]);
  if (!show) return null;
  return <div className="fixed bottom-20 right-4 z-50 max-w-[calc(100vw-2rem)] rounded-md border border-blue-400/30 bg-blue-500/15 px-4 py-3 text-sm text-blue-100 shadow-2xl shadow-black/60 backdrop-blur">Term collected: {terms.join(", ")}</div>;
}
