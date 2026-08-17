"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OptionType } from "./blackScholes";
import { levels } from "./levels";
import type { Ticker } from "./mockData";

export type Position = {
  id: string;
  ticker: Ticker;
  type: OptionType;
  strike: number;
  dte: number;
  quantity: number;
  entryPrice: number;
  currentPrice: number;
};

export type Trade = {
  id: string;
  date: string;
  action: "BUY" | "SELL";
  ticker: Ticker;
  description: string;
  amount: number;
};

type AcademyState = {
  currentLevel: number;
  completedLessons: string[];
  quizScores: Record<string, number>;
  unlockedTerms: string[];
  portfolio: { cash: number; positions: Position[] };
  tradeHistory: Trade[];
  completeLesson: (lessonId: string, terms: string[]) => void;
  saveQuizScore: (quizId: string, score: number, level: number) => void;
  unlockTerms: (terms: string[]) => void;
  buyPosition: (position: Position) => void;
  updatePosition: (id: string, currentPrice: number, dte: number) => void;
  sellPosition: (id: string) => void;
  resetPortfolio: () => void;
};

export const useAcademyStore = create<AcademyState>()(
  persist(
    (set) => ({
      currentLevel: 1,
      completedLessons: [],
      quizScores: {},
      unlockedTerms: ["option", "underlying", "contract"],
      portfolio: { cash: 10000, positions: [] },
      tradeHistory: [],
      completeLesson: (lessonId, terms) =>
        set((state) => ({
          completedLessons: Array.from(new Set([...state.completedLessons, lessonId])),
          unlockedTerms: Array.from(new Set([...state.unlockedTerms, ...terms])),
        })),
      saveQuizScore: (quizId, score, level) =>
        set((state) => ({
          quizScores: { ...state.quizScores, [quizId]: Math.max(score, state.quizScores[quizId] ?? 0) },
          currentLevel: score >= 80 ? Math.max(state.currentLevel, Math.min(level + 1, levels.length)) : state.currentLevel,
        })),
      unlockTerms: (terms) => set((state) => ({ unlockedTerms: Array.from(new Set([...state.unlockedTerms, ...terms])) })),
      buyPosition: (position) =>
        set((state) => {
          const cost = position.entryPrice * 100 * position.quantity;
          return {
            portfolio: { cash: state.portfolio.cash - cost, positions: [...state.portfolio.positions, position] },
            tradeHistory: [
              { id: crypto.randomUUID(), date: new Date().toLocaleDateString(), action: "BUY", ticker: position.ticker, description: `${position.quantity} ${position.type} ${position.strike}`, amount: -cost },
              ...state.tradeHistory,
            ],
          };
        }),
      updatePosition: (id, currentPrice, dte) =>
        set((state) => ({
          portfolio: {
            ...state.portfolio,
            positions: state.portfolio.positions.map((p) => (p.id === id ? { ...p, currentPrice, dte } : p)),
          },
        })),
      sellPosition: (id) =>
        set((state) => {
          const pos = state.portfolio.positions.find((p) => p.id === id);
          if (!pos) return state;
          const proceeds = pos.currentPrice * 100 * pos.quantity;
          return {
            portfolio: { cash: state.portfolio.cash + proceeds, positions: state.portfolio.positions.filter((p) => p.id !== id) },
            tradeHistory: [
              { id: crypto.randomUUID(), date: new Date().toLocaleDateString(), action: "SELL", ticker: pos.ticker, description: `${pos.quantity} ${pos.type} ${pos.strike}`, amount: proceeds },
              ...state.tradeHistory,
            ],
          };
        }),
      resetPortfolio: () => set({ portfolio: { cash: 10000, positions: [] }, tradeHistory: [] }),
    }),
    { name: "options-academy-store" },
  ),
);
