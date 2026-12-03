"use client";

import React from "react";
import { CheckCircle2, XCircle } from "lucide-react";
import type { TrueFalseQuestion } from "@/types/edulingo";

interface TrueFalseCardProps {
  question: TrueFalseQuestion;
  selectedValue: boolean | null;
  onSelect: (val: boolean) => void;
  locked: boolean;
}

export function TrueFalseCard({
  question,
  selectedValue,
  onSelect,
  locked,
}: TrueFalseCardProps) {
  const choices: { label: string; value: boolean; Icon: typeof CheckCircle2 }[] =
    [
      { label: "Verdadero", value: true, Icon: CheckCircle2 },
      { label: "Falso", value: false, Icon: XCircle },
    ];

  return (
    <div className="space-y-5">
      <blockquote className="rounded-3xl border-2 border-slate-200 bg-slate-50 p-5 text-base sm:text-lg font-bold italic leading-relaxed text-slate-800">
        «{question.payload.statement}»
      </blockquote>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {choices.map(({ label, value, Icon }) => {
          const isSelected = selectedValue === value;
          const isCorrect = question.answerKey.isTrue === value;

          let btnClass =
            "border-slate-200 bg-white text-slate-800 hover:bg-slate-50";
          if (!locked && isSelected) {
            btnClass =
              "border-violet-600 bg-violet-50 text-violet-900 ring-2 ring-violet-200";
          } else if (locked && isCorrect) {
            btnClass = "border-emerald-500 bg-emerald-50 text-emerald-950";
          } else if (locked && isSelected && !isCorrect) {
            btnClass = "border-rose-400 bg-rose-50 text-rose-950";
          }

          return (
            <button
              key={label}
              type="button"
              disabled={locked}
              onClick={() => onSelect(value)}
              className={`flex items-center justify-center gap-2.5 rounded-2xl border-2 border-b-4 px-5 py-4 text-base font-extrabold transition-all active:translate-y-0.5 ${btnClass}`}
            >
              <Icon className="h-5 w-5" />
              <span>{label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
