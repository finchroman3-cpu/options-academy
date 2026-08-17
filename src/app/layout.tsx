import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { BookOpen, ChartCandlestick, Home, Layers3, Library, LineChart, LogOut, Sparkles } from "lucide-react";
import "./globals.css";
import { MobileNav } from "@/components/MobileNav";
import { ProgressTracker } from "@/components/ProgressTracker";

export const metadata: Metadata = {
  title: "Options Trading Academy",
  description: "Interactive lessons, simulations, quizzes, and LEAPS tools for options education.",
  appleWebApp: {
    capable: true,
    title: "Options Academy",
    statusBarStyle: "black-translucent",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#0a0a0a",
};

const nav = [
  { href: "/", label: "Home", icon: Home },
  { href: "/learn", label: "Learn", icon: BookOpen },
  { href: "/leaps", label: "LEAPS", icon: LineChart },
  { href: "/simulator", label: "Sim", icon: ChartCandlestick },
  { href: "/builder", label: "Build", icon: Layers3 },
  { href: "/learn/10", label: "Bonus", icon: Sparkles },
  { href: "/glossary", label: "Terms", icon: Library },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body>
        <div className="min-h-screen pb-16 md:pb-0 md:pl-64">
          <aside className="fixed left-0 top-0 hidden h-screen w-64 border-r border-white/10 bg-[#0f0f0f]/95 p-5 shadow-2xl shadow-black/50 backdrop-blur md:block">
            <Link href="/" className="text-xl font-bold text-white">Options Academy</Link>
            <nav className="mt-8 grid gap-2">
              {nav.map((item) => (
                <Link key={item.href} href={item.href} className="focus-ring flex items-center gap-3 rounded-md px-3 py-2 text-sm text-neutral-300 transition hover:bg-white/5 hover:text-white active:scale-95">
                  <item.icon size={18} />
                  {item.label}
                </Link>
              ))}
            </nav>
            <form action="/api/auth/logout" method="post" className="absolute bottom-5 left-5 right-5">
              <button type="submit" className="focus-ring flex w-full items-center gap-3 rounded-md border-0 bg-transparent px-3 py-2 text-left text-sm text-neutral-400 transition hover:bg-white/5 hover:text-white active:scale-95">
                <LogOut size={18} />
                Logout
              </button>
            </form>
          </aside>
          <ProgressTracker />
          <main className="mx-auto max-w-7xl animate-[fadeIn_220ms_ease-out] px-4 py-6 sm:px-6 lg:px-8">{children}</main>
          <MobileNav />
        </div>
      </body>
    </html>
  );
}
