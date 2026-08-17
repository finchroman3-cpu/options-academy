import Database from "better-sqlite3";
import path from "node:path";
import { glossaryTerms } from "../lib/glossary";
import { quizzes } from "../lib/levels";
import { createSchema } from "./schema";

export function seedDatabase(file = path.join(process.cwd(), "options-academy.sqlite")) {
  const db = new Database(file);
  createSchema(db);
  const existing = db.prepare("SELECT COUNT(*) as count FROM quiz_questions").get() as { count: number };
  if (existing.count === 0) {
    const insertQuiz = db.prepare("INSERT INTO quiz_questions (quiz_id, question, correct_answer, options_json, explanation) VALUES (?, ?, ?, ?, ?)");
    for (const [quizId, questions] of Object.entries(quizzes)) {
      for (const [question, correct, options, explanation] of questions) {
        insertQuiz.run(quizId, question, correct, JSON.stringify(options), explanation);
      }
    }
  }
  const existingTerms = db.prepare("SELECT COUNT(*) as count FROM glossary_terms").get() as { count: number };
  if (existingTerms.count === 0) {
    const insertTerm = db.prepare("INSERT INTO glossary_terms (slug, name, definition, analogy, level, difficulty) VALUES (?, ?, ?, ?, ?, ?)");
    for (const term of glossaryTerms) insertTerm.run(term.slug, term.name, term.definition, term.analogy, term.level, term.difficulty);
  }
  return db;
}
