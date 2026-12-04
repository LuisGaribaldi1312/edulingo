"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Heart,
  RotateCcw,
  Sparkles,
  XCircle,
} from "lucide-react";
import {
  AvatarCoachBanner,
  EdulingoAvatar,
} from "@/components/brand/EdulingoAvatar";
import { ExerciseIllustration } from "@/components/lesson/ExerciseIllustration";
import { FillBlankCard } from "@/components/lesson/FillBlankCard";
import { MultipleChoiceCard } from "@/components/lesson/MultipleChoiceCard";
import { OrderingCard } from "@/components/lesson/OrderingCard";
import { TrueFalseCard } from "@/components/lesson/TrueFalseCard";
import { GamificationHud } from "@/components/ui/GamificationHud";
import {
  type GradeResult,
  gradeQuestion,
  type UserAnswer,
} from "@/lib/grading";
import {
  findQuestionWithContext,
  useEdulingo,
} from "@/lib/store/edulingo-store";

export default function ReviewPage() {
  const { mistakes, resolveMistakeAttempt } = useEdulingo();

  const pendingMistakes = useMemo(
    () => mistakes.filter((m) => !m.resolved),
    [mistakes]
  );

  const [activeMistakeId, setActiveMistakeId] = useState<string | null>(null);
  const [mcOptionId, setMcOptionId] = useState<string>("");
  const [fillValue, setFillValue] = useState<string>("");
  const [tfValue, setTfValue] = useState<boolean | null>(null);
  const [orderedIds, setOrderedIds] = useState<string[]>([]);
  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);

  const selectedMistake =
    pendingMistakes.find((m) => m.id === activeMistakeId) ??
    pendingMistakes[0] ??
    null;

  const ctx = selectedMistake
    ? findQuestionWithContext(selectedMistake.questionId)
    : null;

  const resetInputs = () => {
    setMcOptionId("");
    setFillValue("");
    setTfValue(null);
    setOrderedIds([]);
    setGradeResult(null);
  };

  const handleCheck = () => {
    if (!ctx?.question || gradeResult !== null) return;
    const q = ctx.question;
    let ans: UserAnswer;
    switch (q.exerciseType) {
      case "multiple_choice":
        ans = { type: "multiple_choice", selectedOptionId: mcOptionId };
        break;
      case "fill_blank":
        ans = { type: "fill_blank", value: fillValue };
        break;
      case "true_false":
        ans = { type: "true_false", value: Boolean(tfValue) };
        break;
      case "ordering":
        ans = { type: "ordering", orderedItemIds: orderedIds };
        break;
    }

    const res = gradeQuestion(q, ans);
    setGradeResult(res);
    resolveMistakeAttempt(q.id, res.isCorrect);
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <GamificationHud />

      <main className="w-full flex-1 px-3 py-6 pb-24 sm:px-6 lg:px-8 md:pb-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-black text-slate-900">
              Centro de Repaso Espaciado (Leitner)
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Domina las preguntas que fallaste anteriormente: cada acierto sube
              tu caja Leitner, suma +5 XP y recupera +1 corazón.
            </p>
          </div>
          <span className="rounded-2xl border-2 border-rose-200 bg-rose-50 px-4 py-2 text-xs font-extrabold text-rose-700">
            {pendingMistakes.length} pendientes por consolidar
          </span>
        </div>

        {pendingMistakes.length === 0 ? (
          <div className="mt-8 rounded-3xl border-2 border-slate-200 bg-white p-8 sm:p-10 text-center shadow-sm">
            <div className="mx-auto flex justify-center">
              <EdulingoAvatar
                avatarId="mia"
                variant="full"
                className="h-36 sm:h-44 w-auto"
              />
            </div>
            <h2 className="mt-3 text-xl font-black text-slate-900">
              ¡Bandeja de errores limpia!
            </h2>
            <p className="mt-2 max-w-md mx-auto text-sm text-slate-600">
              No tienes reactivos pendientes de repaso en este momento. Sigue
              avanzando en cualquiera de los 4 niveles académicos.
            </p>
            <Link href="/" className="btn-duo-primary mt-6">
              Ir a las Rutas de Aprendizaje
            </Link>
          </div>
        ) : (
          <div className="mt-6 space-y-5">
            <AvatarCoachBanner
              avatarId="mia"
              badge="Entrenamiento Leitner"
              title={`¡Vamos a consolidar ${pendingMistakes.length} reactivo${pendingMistakes.length === 1 ? "" : "s"}!`}
              message="Cada acierto en tu repaso espaciado suma +5 XP y recupera +1 corazón."
              variant="bust"
            />
            <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Lista lateral de errores */}
            <aside className="lg:col-span-4 space-y-2.5">
              {pendingMistakes.map((mistake) => {
                const info = findQuestionWithContext(mistake.questionId);
                if (!info) return null;
                const isSelected = mistake.id === selectedMistake?.id;
                return (
                  <button
                    key={mistake.id}
                    type="button"
                    onClick={() => {
                      setActiveMistakeId(mistake.id);
                      resetInputs();
                    }}
                    className={`w-full rounded-2xl border-2 p-3.5 text-left transition-all ${
                      isSelected
                        ? "border-slate-900 border-b-4 bg-white shadow-sm"
                        : "border-slate-200 bg-white/80 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px] font-extrabold">
                      <span className="text-emerald-700">
                        {info.subject?.name ?? "Materia"}
                      </span>
                      <span className="rounded-md bg-amber-100 px-2 py-0.5 text-amber-900">
                        Caja {mistake.masteryBox}/5
                      </span>
                    </div>
                    <p className="mt-1 line-clamp-2 text-xs font-bold text-slate-800">
                      {info.question.prompt}
                    </p>
                    <div className="mt-1.5 text-[11px] font-semibold text-slate-400">
                      Fallos acumulados: {mistake.mistakeCount}
                    </div>
                  </button>
                );
              })}
            </aside>

            {/* Tarjeta activa de repaso */}
            <section className="lg:col-span-8 rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm">
              {ctx && selectedMistake && (
                <>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                        {ctx.subject?.name} · {ctx.lesson?.title}
                      </span>
                      <h2 className="mt-1 text-lg font-black text-slate-900">
                        {ctx.question.prompt}
                      </h2>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-xl bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-600">
                      <Heart className="h-3.5 w-3.5 fill-rose-500" />
                      <span>+1 al acertar</span>
                    </span>
                  </div>

                  <ExerciseIllustration
                    prompt={ctx.question.prompt}
                    exerciseType={ctx.question.exerciseType}
                    subject={ctx.subject}
                  />

                  <div className="mt-5">
                    {ctx.question.exerciseType === "multiple_choice" && (
                      <MultipleChoiceCard
                        question={ctx.question}
                        selectedOptionId={mcOptionId}
                        onSelect={setMcOptionId}
                        locked={gradeResult !== null}
                      />
                    )}
                    {ctx.question.exerciseType === "fill_blank" && (
                      <FillBlankCard
                        question={ctx.question}
                        value={fillValue}
                        onChange={setFillValue}
                        locked={gradeResult !== null}
                      />
                    )}
                    {ctx.question.exerciseType === "true_false" && (
                      <TrueFalseCard
                        question={ctx.question}
                        selectedValue={tfValue}
                        onSelect={setTfValue}
                        locked={gradeResult !== null}
                      />
                    )}
                    {ctx.question.exerciseType === "ordering" && (
                      <OrderingCard
                        question={ctx.question}
                        orderedIds={orderedIds}
                        onChangeOrder={setOrderedIds}
                        locked={gradeResult !== null}
                      />
                    )}
                  </div>

                  {gradeResult && (
                    <div
                      className={`mt-5 flex items-start gap-3 rounded-2xl border-2 p-4 ${
                        gradeResult.isCorrect
                          ? "border-emerald-300 bg-emerald-50 text-emerald-950"
                          : "border-rose-300 bg-rose-50 text-rose-950"
                      }`}
                    >
                      {gradeResult.isCorrect ? (
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" />
                      ) : (
                        <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-600" />
                      )}
                      <div className="text-xs sm:text-sm">
                        <div className="font-black">
                          {gradeResult.feedbackTitle}
                        </div>
                        <p className="mt-0.5">{gradeResult.explanation}</p>
                      </div>
                    </div>
                  )}

                  <div className="mt-6 flex justify-end gap-3">
                    {gradeResult === null ? (
                      <button
                        type="button"
                        onClick={handleCheck}
                        className="btn-duo-primary"
                      >
                        Comprobar repaso
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={resetInputs}
                        className="btn-duo-secondary"
                      >
                        <RotateCcw className="mr-1.5 h-4 w-4" />
                        <span>Siguiente ejercicio</span>
                      </button>
                    )}
                  </div>
                </>
              )}
            </section>
          </div>
          </div>
        )}
      </main>
    </div>
  );
}
