"use client";

import React, { useEffect } from "react";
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

const OFFSETS = ["translate-x-0", "-translate-x-8", "translate-x-8"];
const OFFSET_PX = [0, -32, 32];

function StarRankingRow({
  stars,
  isCompleted,
}: {
  stars: number;
  isCompleted: boolean;
}) {
  return (
    <div
      className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 shadow-sm"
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
            className={`h-4 w-4 transition-all ${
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
 * Dibuja un caminito curvo de puntitos entre el subtema `fromIdx` y `toIdx`.
 * Cuando el subtema origen está completado, los puntitos se iluminan en dorado
 * de forma secuencial apuntando hacia la siguiente lección por responder.
 */
function GoldenDottedConnector({
  fromOffsetPx,
  toOffsetPx,
  mode,
}: {
  fromOffsetPx: number;
  toOffsetPx: number;
  mode: "locked" | "steady" | "illuminating";
}) {
  const centerX = 80;
  const startX = centerX + fromOffsetPx;
  const endX = centerX + toOffsetPx;
  const height = 56;
  const dotCount = 6;

  // Curva cuadrática suave entre el nodo superior y el nodo inferior
  const ctrlX = (startX + endX) / 2 + (endX >= startX ? 12 : -12);
  const ctrlY = height / 2;

  const points = Array.from({ length: dotCount }, (_, i) => {
    const t = (i + 1) / (dotCount + 1);
    const inv = 1 - t;
    const x = inv * inv * startX + 2 * inv * t * ctrlX + t * t * endX;
    const y = inv * inv * 4 + 2 * inv * t * ctrlY + t * t * (height - 4);
    return { x, y, i };
  });

  return (
    <div
      className="relative flex flex-col items-center justify-center py-1"
      aria-hidden="true"
    >
      <svg
        width="160"
        height={height}
        viewBox={`0 0 160 ${height}`}
        className="overflow-visible"
      >
        {points.map(({ x, y, i }) => {
          const isLit = mode === "illuminating" || mode === "steady";
          const radius = mode === "illuminating" ? 5 : isLit ? 4.5 : 3.5;

          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={radius}
              style={
                mode === "illuminating"
                  ? { animationDelay: `${i * 130}ms` }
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

      {mode === "illuminating" && (
        <span className="mt-0.5 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-[10px] font-black text-amber-800 shadow-sm animate-pulse">
          ✨ Camino desbloqueado
        </span>
      )}
    </div>
  );
}

export function LessonPathTree({
  levelSlug,
  unit,
  lessons,
  recommendedLessonId,
  justCompletedLessonId,
  onAnimationConsumed,
}: LessonPathTreeProps) {
  const totalStarsEarned = lessons.reduce((acc, l) => acc + l.crowns, 0);
  const maxSubjectStars = lessons.length * 3;

  useEffect(() => {
    if (!justCompletedLessonId || !onAnimationConsumed) return;
    const belongsHere = lessons.some((l) => l.id === justCompletedLessonId);
    if (!belongsHere) return;
    const timer = window.setTimeout(() => {
      onAnimationConsumed();
    }, 4500);
    return () => window.clearTimeout(timer);
  }, [justCompletedLessonId, lessons, onAnimationConsumed]);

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

      {/* Camino serpenteante con puntitos dorados iluminados hacia el siguiente subtema */}
      <div className="flex flex-col items-center py-9 px-4 bg-[radial-gradient(#e2e8f0_1.2px,transparent_1.2px)] [background-size:18px_18px]">
        {lessons.map((lesson, idx) => {
          const isLocked = lesson.status === "locked";
          const isCompleted = lesson.status === "completed";
          const isRecommended = lesson.id === recommendedLessonId;
          const offsetClass = OFFSETS[idx % OFFSETS.length] ?? "translate-x-0";
          const currentOffsetPx = OFFSET_PX[idx % OFFSET_PX.length] ?? 0;

          const nextLesson = lessons[idx + 1];
          const nextOffsetPx =
            OFFSET_PX[(idx + 1) % OFFSET_PX.length] ?? 0;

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
            <React.Fragment key={lesson.id}>
              <div className={`flex flex-col items-center ${offsetClass}`}>
                {isRecommended && !isLocked && (
                  <div className="mb-2.5 animate-bounce rounded-xl border-2 border-slate-200 bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 shadow-sm">
                    {lesson.status === "in_progress"
                      ? "¡En curso!"
                      : "¡Siguiente lección!"}
                  </div>
                )}

                {isLocked ? (
                  <div
                    aria-disabled="true"
                    title="Completa el subtema anterior para desbloquear este nodo"
                    className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] ${nodeVisual}`}
                  >
                    <Lock className="h-7 w-7" />
                  </div>
                ) : (
                  <Link
                    href={`/lesson/${lesson.id}`}
                    className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] transition-all active:translate-y-1 active:border-b-2 ${nodeVisual} ${
                      isRecommended
                        ? "ring-4 ring-amber-400/50 ring-offset-4 shadow-[0_0_20px_rgba(251,191,36,0.4)]"
                        : ""
                    }`}
                  >
                    {isCompleted ? (
                      <Check className="h-9 w-9 stroke-[3]" />
                    ) : (
                      <Play className="ml-0.5 h-8 w-8 fill-current" />
                    )}

                    {/* Insignia de ranking de estrellas en esquina */}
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

                {/* Ranking de 3 estrellas iluminadas debajo del nodo */}
                <StarRankingRow
                  stars={lesson.crowns}
                  isCompleted={isCompleted}
                />

                {/* Tarjeta descriptiva del subtema */}
                <div className="mt-2 max-w-[250px] text-center">
                  <div className="text-sm font-extrabold leading-tight text-slate-900">
                    {lesson.title}
                  </div>
                  <p className="mt-0.5 text-xs text-slate-500 line-clamp-2">
                    {lesson.objective}
                  </p>
                  <div className="mt-1.5 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold">
                    <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-800">
                      +{lesson.xpReward} XP
                    </span>
                    <span className="text-slate-400">
                      • {lesson.estimatedMinutes} min
                    </span>
                    {lesson.bestScorePercent > 0 && (
                      <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-emerald-800">
                        Mejor: {lesson.bestScorePercent}%
                      </span>
                    )}
                  </div>

                  {!isLocked && (
                    <Link
                      href={`/lesson/${lesson.id}`}
                      className="mt-2.5 inline-flex items-center justify-center rounded-xl border-2 border-slate-200 bg-white px-3.5 py-1.5 text-xs font-extrabold text-slate-700 hover:border-emerald-400 hover:text-emerald-700 transition-colors"
                    >
                      {isCompleted ? "Mejorar estrellas" : "Iniciar subtema →"}
                    </Link>
                  )}
                </div>
              </div>

              {/* Caminito de puntitos dorados rumbo a la siguiente lección */}
              {nextLesson && (
                <GoldenDottedConnector
                  fromOffsetPx={currentOffsetPx}
                  toOffsetPx={nextOffsetPx}
                  mode={connectorMode}
                />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
}
