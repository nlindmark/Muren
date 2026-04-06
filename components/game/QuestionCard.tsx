"use client";

import { Question } from "@/lib/types";

interface QuestionCardProps {
  question: Question;
  answerRevealed: boolean;
  onReveal: () => void;
  questionNumber: number;
}

export default function QuestionCard({
  question,
  answerRevealed,
  onReveal,
  questionNumber,
}: QuestionCardProps) {
  return (
    <div className="w-full max-w-2xl bg-muren-card border border-blue-900 rounded-2xl p-8 text-center">
      <div className="text-blue-500 text-xs uppercase tracking-widest mb-4">
        Fråga {questionNumber}
      </div>
      <p className="text-white text-2xl font-semibold leading-relaxed mb-6">
        {question.text}
      </p>

      {answerRevealed ? (
        <div className="mt-4 p-4 bg-green-900/30 border border-green-700 rounded-xl">
          <p className="text-green-400 text-sm uppercase tracking-wider mb-1">Svar</p>
          <p className="text-white text-xl font-bold">{question.answer}</p>
        </div>
      ) : (
        <button
          onClick={onReveal}
          className="mt-2 px-8 py-2 text-sm font-medium rounded-lg border border-blue-700 text-blue-400 hover:bg-blue-900/40 transition-colors"
        >
          Visa svar
        </button>
      )}
    </div>
  );
}
