"use client";

import React from "react";
import type { MultipleChoiceQuestion } from "@/types/edulingo";

interface MultipleChoiceCardProps {
  question: MultipleChoiceQuestion;
  selectedOptionId: string;
  onSelect: (optionId: string) => void;
  locked: boolean;
}

export function MultipleChoiceCard({
  question,
  selectedOptionId,
  onSelect,
  locked,
}: MultipleChoiceCardProps) {
  return (
    <div className="space-y-3" role="radiogroup" aria-label={question.prompt}>
      {question.payload.options.map((option, index) => {
        const isSelected = selectedOptionId === option.id;
        const isCorrect = option.id === question.answerKey.correctOptionId;

        let cardStyle =
          "border-slate-200 bg-white text-slate-800 hover:bg-slate-50 hover:border-slate-300";
        if (!locked && isSelected) {
          cardStyle = "border-sky-500 bg-sky-50 text-sky-900 ring-2 ring-sky-200";
        } else if (locked && isCorrect) {
          cardStyle = "border-emerald-500 bg-emerald-50 text-emerald-950";
        } else if (locked && isSelected && !isCorrect) {
          cardStyle = "border-rose-400 bg-rose-50 text-rose-950";
        }

        return (
          <button
            key={option.id}
            type="button"
            disabled={locked}
            onClick={() => onSelect(option.id)}
            className={`flex w-full items-center gap-3.5 rounded-2xl border-2 border-b-4 px-4 py-3.5 text-left transition-all active:translate-y-0.5 disabled:cursor-default ${cardStyle}`}
          >
            <span
              className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border-2 text-xs font-black ${
                isSelected
                  ? "border-current bg-white/70"
                  : "border-slate-200 bg-slate-50 text-slate-500"
              }`}
            >
              {index + 1}
            </span>
            <span className="text-sm sm:text-base font-bold leading-snug">
              {option.text}
            </span>
          </button>
        );
      })}
    </div>
  );
}
