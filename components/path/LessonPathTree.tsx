"use client";

import React from "react";
import Link from "next/link";
import { Check, Lock, Play, Sparkles, Star } from "lucide-react";
import type { ResolvedLesson } from "@/lib/progression";
import type { AcademicLevelSlug, Unit } from "@/types/edulingo";

interface LessonPathTreeProps {
  levelSlug: AcademicLevelSlug;
  unit: Unit;
  lessons: readonly ResolvedLesson[];
  recommendedLessonId: string | null;
  justCompletedLessonId?: string | null;
  onAnimationConsumed?: () => void;
}

const BANNER_GRADIENT: Record<AcademicLevelSlug, string> = {
  primaria: "from-emerald-500 to-teal-600",
  secundaria: "from-sky-500 to-blue-600",
  preparatoria: "from-violet-500 to-purple-600",
  universidad: "from-amber-500 to-orange-600",
};

const NODE_UNLOCKED_STYLE: Record<AcademicLevelSlug, string> = {
  primaria: "bg-emerald-500 border-emerald-700 hover:bg-emerald-400 text-white",
  secundaria: "bg-sky-500 border-sky-700 hover:bg-sky-400 text-white",
  preparatoria:
    "bg-violet-500 border-violet-700 hover:bg-violet-400 text-white",
  universidad: "bg-amber-500 border-amber-700 hover:bg-amber-400 text-white",
};

function StarRankingRow({
  stars,
  isCompleted,
}: {
  stars: number;
  isCompleted: boolean;
}) {
  return (
    <div
      className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5"
      aria-label={`Ranking de ${stars} de 3 estrellas`}
    >
      {[1, 2, 3].map((slot) => {
        const lit = stars >= slot;
        return (
          <Star
            key={slot}
            style={
              lit ? { animationDelay: `${(slot - 1) * 140}ms` } : undefined
            }
            className={`h-3.5 w-3.5 transition-all ${
              lit
                ? "star-illuminated fill-amber-400 text-amber-500"
                : "fill-slate-100 text-slate-300"
            }`}
          />
        );
      })}
      <span
        className={`ml-1 text-[10px] font-black uppercase tracking-wide ${
          stars === 3
            ? "text-amber-600"
            : isCompleted
            ? "text-slate-600"
            : "text-slate-400"
        }`}
      >
        {stars === 3
          ? "3★ Dominado"
          : stars > 0
          ? `${stars}/3 ★`
          : "0/3 ★"}
      </span>
    </div>
  );
}

/**
 * Conector vertical directo entre el borde inferior de un círculo grande
 * y el borde superior del siguiente círculo grande, con puntos bien separados
 * y una onda luminosa repetitiva cada ~2.2 segundos rumbo a la siguiente lección.
 */
function GoldenDottedConnector({
  mode,
}: {
  mode: "locked" | "steady" | "illuminating";
}) {
  const height = 96;
  const dotCount = 5;
  const yPositions = Array.from(
    { length: dotCount },
    (_, i) => 12 + i * ((height - 24) / (dotCount - 1))
  );

  return (
    <div
      className="flex w-20 flex-col items-center justify-center py-1"
      aria-hidden="true"
    >
      <svg
        width="32"
        height={height}
        viewBox={`0 0 32 ${height}`}
        className="overflow-visible"
      >
        {yPositions.map((y, i) => {
          const radius = mode === "illuminating" ? 5 : mode === "steady" ? 4.5 : 3.5;

          return (
            <circle
              key={i}
              cx={16}
              cy={y}
              r={radius}
              style={
                mode === "illuminating"
                  ? { animationDelay: `${i * 280}ms` }
                  : undefined
              }
              className={
                mode === "illuminating"
                  ? "golden-dot-animated"
                  : mode === "steady"
                  ? "golden-dot-steady"
                  : "fill-slate-300"
              }
            />
          );
        })}
      </svg>
    </div>
  );
}

export function LessonPathTree({
  levelSlug,
  unit,
  lessons,
  recommendedLessonId,
  justCompletedLessonId,
}: LessonPathTreeProps) {
  const totalStarsEarned = lessons.reduce((acc, l) => acc + l.crowns, 0);
  const maxSubjectStars = lessons.length * 3;

  return (
    <div className="overflow-hidden rounded-3xl border-2 border-slate-200 bg-white shadow-sm">
      {/* Cabecera de la unidad con Ranking Global de Estrellas */}
      <div
        className={`bg-gradient-to-r ${BANNER_GRADIENT[levelSlug]} p-5 text-white`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-white/85">
              4 Subtemas · 40 Ejercicios
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-black/20 px-2.5 py-0.5 text-xs font-black text-amber-200">
              <Star className="h-3.5 w-3.5 fill-amber-300 text-amber-300" />
              <span>
                {totalStarsEarned} / {maxSubjectStars}
              </span>
            </span>
          </div>

          {recommendedLessonId && (
            <Link
              href={`/lesson/${recommendedLessonId}`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-white/20 px-3 py-1.5 text-xs font-extrabold text-white backdrop-blur hover:bg-white/30 transition-colors"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Continuar ruta</span>
            </Link>
          )}
        </div>
        <h2 className="mt-1.5 text-lg font-black leading-snug">{unit.title}</h2>
        <p className="mt-1 text-xs text-white/90">{unit.description}</p>
      </div>

      {/* Ruta directa de círculo a círculo con caminito de puntos dorados */}
      <div className="px-4 py-7 sm:px-6 bg-[radial-gradient(#e2e8f0_1.2px,transparent_1.2px)] [background-size:18px_18px]">
        {lessons.map((lesson, idx) => {
          const isLocked = lesson.status === "locked";
          const isCompleted = lesson.status === "completed";
          const isRecommended = lesson.id === recommendedLessonId;
          const nextLesson = lessons[idx + 1];

          let connectorMode: "locked" | "steady" | "illuminating" = "locked";
          if (nextLesson && isCompleted && nextLesson.status !== "locked") {
            const leadsToNextTarget =
              justCompletedLessonId === lesson.id ||
              nextLesson.id === recommendedLessonId;
            connectorMode = leadsToNextTarget ? "illuminating" : "steady";
          }

          const nodeVisual = isLocked
            ? "bg-slate-200 border-slate-300 text-slate-400 cursor-not-allowed"
            : isCompleted
            ? lesson.crowns === 3
              ? "bg-amber-400 border-amber-600 hover:bg-amber-300 text-amber-950 shadow-[0_0_24px_rgba(251,191,36,0.55)]"
              : "bg-amber-300 border-amber-500 hover:bg-amber-200 text-amber-950"
            : NODE_UNLOCKED_STYLE[levelSlug];

          return (
            <div key={lesson.id} className="flex flex-col">
              {/* Fila del subtema: Círculo grande a la izquierda + Tarjeta a la derecha */}
              <div className="flex items-center gap-4">
                {/* Columna fija de 80px para alinear perfectamente los círculos y el caminito */}
                <div className="flex w-20 shrink-0 flex-col items-center">
                  {isLocked ? (
                    <div
                      aria-disabled="true"
                      title="Aprueba el subtema anterior con al menos 70% para desbloquear este nodo"
                      className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] ${nodeVisual}`}
                    >
                      <Lock className="h-7 w-7" />
                    </div>
                  ) : (
                    <Link
                      href={`/lesson/${lesson.id}`}
                      className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] transition-all active:translate-y-1 active:border-b-2 ${nodeVisual} ${
                        isRecommended
                          ? "ring-4 ring-amber-400/55 ring-offset-4 shadow-[0_0_20px_rgba(251,191,36,0.4)]"
                          : ""
                      }`}
                    >
                      {isCompleted ? (
                        <Check className="h-9 w-9 stroke-[3]" />
                      ) : (
                        <Play className="ml-0.5 h-8 w-8 fill-current" />
                      )}

                      <span className="absolute -bottom-1.5 -right-1.5 flex h-7 min-w-7 items-center justify-center gap-0.5 rounded-full border-2 border-white bg-amber-400 px-1.5 text-[11px] font-black text-amber-950 shadow">
                        <Star
                          className={`h-3 w-3 ${
                            lesson.crowns > 0
                              ? "fill-amber-950 text-amber-950"
                              : "text-amber-800"
                          }`}
                        />
                        <span>{lesson.crowns}</span>
                      </span>
                    </Link>
                  )}
                </div>

                {/* Tarjeta lateral del subtema */}
                <div
                  className={`flex-1 min-w-0 rounded-2xl border-2 p-3.5 transition-all ${
                    isRecommended && !isLocked
                      ? "border-amber-400 bg-amber-50/40 shadow-sm"
                      : isCompleted
                      ? "border-amber-200 bg-white"
                      : "border-slate-200 bg-white/90"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <StarRankingRow
                      stars={lesson.crowns}
                      isCompleted={isCompleted}
                    />
                    {isRecommended && !isLocked && (
                      <span className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-emerald-700">
                        {lesson.status === "in_progress"
                          ? "En curso"
                          : "Siguiente lección"}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-sm font-extrabold leading-tight text-slate-900">
                    {lesson.title}
                  </h3>
                  <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">
                    {lesson.objective}
                  </p>

                  <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-bold">
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-800">
                        +{lesson.xpReward} XP
                      </span>
                      <span className="text-slate-400">
                        • {lesson.estimatedMinutes} min
                      </span>
                      {lesson.bestScorePercent > 0 && (
                        <span
                          className={`rounded-md px-2 py-0.5 ${
                            isCompleted
                              ? "bg-emerald-100 text-emerald-800"
                              : "bg-rose-100 text-rose-700"
                          }`}
                        >
                          {lesson.bestScorePercent}%{!isCompleted ? " (meta ≥70%)" : ""}
                        </span>
                      )}
                    </div>

                    {isLocked ? (
                      <span className="inline-flex items-center gap-1 rounded-xl bg-slate-100 px-2.5 py-1 text-[11px] font-bold text-slate-500">
                        <Lock className="h-3 w-3" />
                        <span>Requiere ≥70% anterior</span>
                      </span>
                    ) : (
                      <Link
                        href={`/lesson/${lesson.id}`}
                        className={`inline-flex items-center justify-center rounded-xl px-3 py-1.5 text-xs font-extrabold transition-colors ${
                          isRecommended
                            ? "bg-emerald-500 text-white border-b-2 border-emerald-700 hover:bg-emerald-400"
                            : "border-2 border-slate-200 bg-white text-slate-700 hover:border-emerald-400 hover:text-emerald-700"
                        }`}
                      >
                        {isCompleted ? "Repasar" : "Iniciar →"}
                      </Link>
                    )}
                  </div>
                </div>
              </div>

              {/* Caminito directo de círculo a círculo */}
              {nextLesson && (
                <div className="flex items-center">
                  <GoldenDottedConnector mode={connectorMode} />
                  {connectorMode === "illuminating" && (
                    <span className="ml-4 inline-flex items-center gap-1.5 rounded-full border border-amber-300 bg-amber-50 px-3 py-1 text-[11px] font-extrabold text-amber-800 shadow-sm">
                      ✨ Avanza hacia {nextLesson.title}
                    </span>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
