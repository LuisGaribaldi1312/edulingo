"use client";

import React from "react";
import { ArrowDown, ArrowUp, RotateCcw } from "lucide-react";
import type { OrderingQuestion } from "@/types/edulingo";

interface OrderingCardProps {
  question: OrderingQuestion;
  orderedIds: string[];
  onChangeOrder: (nextIds: string[]) => void;
  locked: boolean;
}

export function OrderingCard({
  question,
  orderedIds,
  onChangeOrder,
  locked,
}: OrderingCardProps) {
  const itemById = new Map(
    question.payload.items.map((item) => [item.id, item])
  );

  const remainingItems = question.payload.items.filter(
    (item) => !orderedIds.includes(item.id)
  );

  const handleAddItem = (id: string) => {
    if (locked) return;
    onChangeOrder([...orderedIds, id]);
  };

  const handleRemoveItem = (id: string) => {
    if (locked) return;
    onChangeOrder(orderedIds.filter((existingId) => existingId !== id));
  };

  const handleMove = (index: number, direction: -1 | 1) => {
    if (locked) return;
    const targetIndex = index + direction;
    if (targetIndex < 0 || targetIndex >= orderedIds.length) return;
    const copy = [...orderedIds];
    const current = copy[index]!;
    copy[index] = copy[targetIndex]!;
    copy[targetIndex] = current;
    onChangeOrder(copy);
  };

  return (
    <div className="space-y-5">
      {/* Zona superior: secuencia construida por el estudiante */}
      <div className="rounded-3xl border-2 border-slate-200 bg-slate-50 p-4 space-y-2.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
            Tu secuencia ({orderedIds.length} / {question.payload.items.length})
          </span>
          {!locked && orderedIds.length > 0 && (
            <button
              type="button"
              onClick={() => onChangeOrder([])}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 hover:text-slate-800"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Limpiar</span>
            </button>
          )}
        </div>

        {orderedIds.length === 0 ? (
          <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-white/60 py-6 text-center text-xs sm:text-sm font-semibold text-slate-400">
            Toca los pasos de abajo en el orden correcto para armar tu respuesta
          </div>
        ) : (
          <div className="space-y-2">
            {orderedIds.map((id, idx) => {
              const item = itemById.get(id);
              if (!item) return null;
              const isCorrectSpot =
                locked && question.answerKey.correctOrderIds[idx] === id;

              return (
                <div
                  key={id}
                  className={`flex items-center justify-between gap-2 rounded-2xl border-2 border-b-4 px-3.5 py-2.5 text-sm font-bold transition-all ${
                    locked
                      ? isCorrectSpot
                        ? "border-emerald-500 bg-emerald-50 text-emerald-950"
                        : "border-rose-400 bg-rose-50 text-rose-950"
                      : "border-sky-300 bg-white text-slate-800"
                  }`}
                >
                  <button
                    type="button"
                    disabled={locked}
                    onClick={() => handleRemoveItem(id)}
                    className="flex flex-1 items-center gap-3 text-left"
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-sky-100 text-xs font-black text-sky-800">
                      {idx + 1}
                    </span>
                    <span>{item.text}</span>
                  </button>

                  {!locked && (
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        aria-label="Subir paso"
                        disabled={idx === 0}
                        onClick={() => handleMove(idx, -1)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      >
                        <ArrowUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Bajar paso"
                        disabled={idx === orderedIds.length - 1}
                        onClick={() => handleMove(idx, 1)}
                        className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-slate-100 disabled:opacity-30"
                      >
                        <ArrowDown className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Zona inferior: pasos pendientes por colocar */}
      {remainingItems.length > 0 && (
        <div className="space-y-2">
          <span className="block text-xs font-extrabold uppercase tracking-wider text-slate-400">
            Pasos disponibles (toca para agregar)
          </span>
          <div className="space-y-2">
            {remainingItems.map((item) => (
              <button
                key={item.id}
                type="button"
                disabled={locked}
                onClick={() => handleAddItem(item.id)}
                className="w-full rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-4 py-3 text-left text-sm font-bold text-slate-700 hover:border-slate-300 hover:bg-slate-50 active:translate-y-0.5 transition-all"
              >
                {item.text}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
