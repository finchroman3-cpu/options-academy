"use client";

import Link from "next/link";
import { BookOpen, ChartCandlestick, ChevronUp, Home, Layers3, Library, LineChart, LogOut, Sparkles } from "lucide-react";

const primaryNav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/simulator", label: "Sim", icon: ChartCandlestick },
  { href: "/glossary", label: "Terms", icon: Library },
];

const moreNav = [
  { href: "/leaps", label: "LEAPS", icon: LineChart },
  { href: "/builder", label: "Build", icon: Layers3 },
  { href: "/learn/10", label: "Bonus", icon: Sparkles },
];

export function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-[#0f0f0f]/95 px-2 pb-[env(safe-area-inset-bottom)] shadow-2xl shadow-black/60 backdrop-blur md:hidden">
      <div className="grid grid-cols-5 items-end gap-1 py-2">
        {primaryNav.map((item) => (
          <Link key={item.href} href={item.href} className="focus-ring flex min-h-12 flex-col items-center justify-center gap-1 rounded-md px-1 text-[11px] font-medium text-neutral-300 transition hover:bg-white/5 hover:text-white active:scale-95">
            <item.icon size={19} />
            {item.label}
          </Link>
        ))}
        <details className="group relative">
          <summary className="focus-ring flex min-h-12 cursor-pointer list-none flex-col items-center justify-center gap-1 rounded-md px-1 text-[11px] font-medium text-neutral-300 transition hover:bg-white/5 hover:text-white active:scale-95 [&::-webkit-details-marker]:hidden">
            <ChevronUp size={19} className="transition group-open:rotate-180" />
            More
          </summary>
          <div className="absolute bottom-full right-0 mb-3 w-44 rounded-md border border-white/10 bg-neutral-950 p-2 shadow-2xl shadow-black/70">
            {moreNav.map((item) => (
              <Link key={item.href} href={item.href} className="focus-ring flex items-center gap-3 rounded-md px-3 py-3 text-sm text-neutral-200 transition hover:bg-white/10 active:scale-95">
                <item.icon size={18} className="text-blue-300" />
                {item.label}
              </Link>
            ))}
            <form action="/api/auth/logout" method="post">
              <button type="submit" className="focus-ring flex w-full items-center gap-3 rounded-md border-0 bg-transparent px-3 py-3 text-left text-sm text-neutral-200 transition hover:bg-white/10 active:scale-95">
                <LogOut size={18} className="text-blue-300" />
                Logout
              </button>
            </form>
          </div>
        </details>
      </div>
    </nav>
  );
}
