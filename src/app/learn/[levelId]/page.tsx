import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { Card, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { levels } from "@/lib/levels";

export default async function LevelPage({ params }: { params: Promise<{ levelId: string }> }) {
  const { levelId } = await params;
  const level = levels.find((l) => l.id === Number(levelId));
  if (!level) notFound();
  const isBonus = level.id === 10;
  return (
    <div className="space-y-6">
      <div>
        <div className={isBonus ? "text-sm font-semibold text-amber-300" : "text-sm text-blue-300"}>{isBonus ? "Bonus" : `Level ${level.id}`}</div>
        <h1 className="mt-2 text-3xl font-bold leading-tight text-white sm:text-4xl">{level.title}</h1>
        <p className="mt-2 max-w-3xl leading-7 text-neutral-400">{level.subtitle}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {level.lessons.map((lesson, index) => (
          <Card key={lesson.id} className="transition hover:-translate-y-1 hover:border-blue-400/35">
            <div className="mb-3 inline-flex rounded-full border border-blue-400/30 bg-blue-500/10 px-3 py-1 text-xs font-semibold text-blue-200">{isBonus ? "Bonus" : `L${level.id}`} · Lesson {index + 1}</div>
            <CardTitle>{lesson.title}</CardTitle>
            <p className="mt-2 text-sm leading-6 text-neutral-400">{lesson.analogy}</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {lesson.terms.map((term) => <span key={term} className="rounded-md bg-white/5 px-2 py-1 text-xs text-neutral-300">{term}</span>)}
            </div>
            <Link href={`/learn/${level.id}/${lesson.id}`} className="mt-5 inline-block w-full sm:w-auto"><Button className="w-full sm:w-auto">Start<ArrowRight size={16} /></Button></Link>
          </Card>
        ))}
      </div>
      <Card className="flex flex-col justify-between gap-4 border-blue-400/25 bg-blue-500/5 sm:flex-row sm:items-center">
        <div>
          <CardTitle>{isBonus ? "Bonus Quiz" : "Level Quiz"}</CardTitle>
          <p className="mt-1 text-sm text-neutral-400">{isBonus ? "Score 80% to pass the trend-reading challenge." : "Score 80% to unlock the next level."}</p>
        </div>
        <Link href={`/quiz/${level.quizId}`}><Button className="w-full sm:w-auto">Take Quiz</Button></Link>
      </Card>
    </div>
  );
}
