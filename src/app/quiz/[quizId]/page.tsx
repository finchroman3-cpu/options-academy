"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { levels, quizzes } from "@/lib/levels";
import { useAcademyStore } from "@/lib/store";

export default function QuizPage() {
  const { quizId } = useParams<{ quizId: string }>();
  const questions = quizzes[quizId as keyof typeof quizzes];
  const level = levels.find((l) => l.quizId === quizId);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const saveQuizScore = useAcademyStore((s) => s.saveQuizScore);
  const best = useAcademyStore((s) => s.quizScores[quizId] ?? 0);
  const score = useMemo(() => {
    if (!questions) return 0;
    return Math.round((questions.filter((q, i) => answers[i] === q[1]).length / questions.length) * 100);
  }, [answers, questions]);
  if (!questions || !level) return <Card>Quiz not found.</Card>;
  const complete = Object.keys(answers).length === questions.length;
  const isBonus = level.id === 10;
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="text-3xl font-bold leading-tight text-white sm:text-4xl">{isBonus ? "Bonus Quiz" : `Level ${level.id} Quiz`}</h1>
        <p className="mt-2 leading-7 text-neutral-400">Best score: {best}%. {isBonus ? "Score 80% to pass the bonus module." : "Score 80% to unlock the next level."}</p>
        <div className="mt-4 h-2 rounded-full bg-white/10"><div className={`h-2 rounded-full ${isBonus ? "bg-amber-400" : "bg-accent"}`} style={{ width: `${(Object.keys(answers).length / questions.length) * 100}%` }} /></div>
      </div>
      {questions.map(([question, correct, options, explanation], index) => {
        const selected = answers[index];
        return (
          <Card key={question}>
            <CardTitle className="text-base">{index + 1}. {question}</CardTitle>
            <div className="mt-4 grid gap-2">
              {options.map((option) => {
                const chosen = selected === option;
                const good = selected && option === correct;
                const bad = chosen && option !== correct;
                return (
                  <button
                    key={option}
                    onClick={() => setAnswers((a) => ({ ...a, [index]: option }))}
                    className={`focus-ring flex min-h-11 items-center justify-between rounded-md border px-3 py-2 text-left text-sm transition active:scale-95 ${
                      good ? "border-emerald-400/40 bg-emerald-500/15 text-emerald-100" : bad ? "border-red-400/40 bg-red-500/15 text-red-100" : "border-white/10 bg-white/5 hover:bg-white/10"
                    }`}
                  >
                    {option}
                    {good && <CheckCircle2 size={17} />}
                    {bad && <XCircle size={17} />}
                  </button>
                );
              })}
            </div>
            {selected && <p className="mt-3 text-sm text-neutral-400">{explanation}</p>}
          </Card>
        );
      })}
      <Card className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <CardTitle>Score: {score}%</CardTitle>
          <p className={score >= 80 ? "text-emerald-300" : "text-yellow-300"}>{complete ? (score >= 80 ? (isBonus ? "Passed. Bonus module complete." : "Passed. Next level unlocked.") : "Review the misses and try again.") : "Answer every question to submit."}</p>
        </div>
        <Button className="w-full sm:w-auto" disabled={!complete} onClick={() => saveQuizScore(quizId, score, level.id)}>Save Score</Button>
      </Card>
      <Link href={`/learn/${level.id}`} className="focus-ring inline-block rounded text-sm text-blue-300 underline decoration-dotted underline-offset-4">Back to level</Link>
    </div>
  );
}
