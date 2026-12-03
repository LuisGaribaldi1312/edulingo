"use client";

import React from "react";
import type { FillBlankQuestion } from "@/types/edulingo";

interface FillBlankCardProps {
  question: FillBlankQuestion;
  value: string;
  onChange: (nextValue: string) => void;
  locked: boolean;
}

export function FillBlankCard({
  question,
  value,
  onChange,
  locked,
}: FillBlankCardProps) {
  const parts = question.payload.sentenceTemplate.split("{{blank}}");
  const before = parts[0] ?? "";
  const after = parts[1] ?? "";

  return (
    <div className="space-y-5">
      {/* Oración con espacio interactivo resaltado */}
      <div className="rounded-3xl border-2 border-slate-200 bg-slate-50 p-5 text-base sm:text-lg font-bold leading-relaxed text-slate-800">
        <span>{before}</span>
        <span
          className={`mx-1.5 inline-flex min-w-[110px] items-center justify-center rounded-xl border-2 border-b-4 px-3 py-1 text-center font-black transition-colors ${
            value.trim().length > 0
              ? "border-sky-500 bg-white text-sky-800"
              : "border-dashed border-slate-300 bg-white/70 text-slate-400"
          }`}
        >
          {value.trim().length > 0 ? value : "______"}
        </span>
        <span>{after}</span>
      </div>

      {/* Campo de escritura directa */}
      <div>
        <label className="mb-1.5 block text-xs font-extrabold uppercase tracking-wider text-slate-400">
          Escribe o selecciona tu respuesta
          {question.answerKey.caseSensitive
            ? " (sensible a mayúsculas/minúsculas)"
            : ""}
        </label>
        <input
          type="text"
          disabled={locked}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={
            question.payload.placeholder ?? "Escribe aquí tu respuesta..."
          }
          className="w-full rounded-2xl border-2 border-slate-200 bg-white px-4 py-3 text-sm sm:text-base font-bold text-slate-900 placeholder:text-slate-400 focus:border-sky-500 focus:outline-none disabled:bg-slate-100"
        />
      </div>

      {/* Banco de palabras sugeridas opcional */}
      {question.payload.wordBank && question.payload.wordBank.length > 0 && (
        <div>
          <span className="mb-2 block text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Banco de opciones rápidas
          </span>
          <div className="flex flex-wrap gap-2.5">
            {question.payload.wordBank.map((word) => {
              const isSelected = value === word;
              return (
                <button
                  key={word}
                  type="button"
                  disabled={locked}
                  onClick={() => onChange(word)}
                  className={`rounded-2xl border-2 border-b-4 px-4 py-2.5 text-sm font-extrabold transition-all active:translate-y-0.5 ${
                    isSelected
                      ? "border-sky-700 bg-sky-500 text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {word}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
