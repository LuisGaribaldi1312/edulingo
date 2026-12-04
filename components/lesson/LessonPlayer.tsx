"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  Flame,
  Heart,
  Lightbulb,
  Lock,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Star,
  Trophy,
  Volume2,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import {
  EdulingoAvatar,
  getAvatarForLevel,
} from "@/components/brand/EdulingoAvatar";
import { ExerciseIllustration } from "@/components/lesson/ExerciseIllustration";
import { FillBlankCard } from "@/components/lesson/FillBlankCard";
import { MultipleChoiceCard } from "@/components/lesson/MultipleChoiceCard";
import { OrderingCard } from "@/components/lesson/OrderingCard";
import { TrueFalseCard } from "@/components/lesson/TrueFalseCard";
import {
  playCorrectSound,
  playIncorrectSound,
  playLessonCompleteAudio,
  playStarIlluminateSound,
  speakStarsConfirmation,
} from "@/lib/audio/sound-effects";
import {
  type GradeResult,
  gradeQuestion,
  type UserAnswer,
} from "@/lib/grading";
import { SEED_LESSONS, SEED_SUBJECTS, SEED_UNITS } from "@/data/seed";
import {
  isSubjectUnlockedForLesson,
  MIN_PASSING_SCORE_PERCENT,
  resolveLessonsWithStatus,
} from "@/lib/progression";
import {
  type CompleteLessonOutcome,
  useEdulingo,
} from "@/lib/store/edulingo-store";
import type { Lesson, Question, Subject } from "@/types/edulingo";

interface LessonPlayerProps {
  lesson: Lesson;
  subject?: Subject;
  questions: readonly Question[];
}

export function LessonPlayer({
  lesson,
  subject,
  questions,
}: LessonPlayerProps) {
  const {
    hydrated,
    profile,
    practiceMode,
    progressList,
    togglePracticeMode,
    loseHeart,
    refillAllHearts,
    recordMistake,
    markLessonInProgress,
    completeLessonSession,
  } = useEdulingo();

  const subjectLockInfo = useMemo(() => {
    if (!hydrated) return { unlocked: true };
    return isSubjectUnlockedForLesson(
      lesson.id,
      SEED_SUBJECTS,
      SEED_UNITS,
      SEED_LESSONS,
      progressList
    );
  }, [hydrated, lesson.id, progressList]);

  const isLessonLocked = useMemo(() => {
    if (!hydrated || !subject) return false;
    if (!subjectLockInfo.unlocked) return true;
    const unitIds = new Set(
      SEED_UNITS.filter((u) => u.subjectId === subject.id).map((u) => u.id)
    );
    const subjectLessons = SEED_LESSONS.filter((l) => unitIds.has(l.unitId));
    const resolved = resolveLessonsWithStatus(subjectLessons, progressList);
    return resolved.find((l) => l.id === lesson.id)?.status === "locked";
  }, [hydrated, subject, subjectLockInfo.unlocked, progressList, lesson.id]);

  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [correctCount, setCorrectCount] = useState<number>(0);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Estados de respuesta para cada tipo de reactivo
  const [mcOptionId, setMcOptionId] = useState<string>("");
  const [fillValue, setFillValue] = useState<string>("");
  const [tfValue, setTfValue] = useState<boolean | null>(null);
  const [orderedIds, setOrderedIds] = useState<string[]>([]);

  const [gradeResult, setGradeResult] = useState<GradeResult | null>(null);
  const [completionOutcome, setCompletionOutcome] =
    useState<CompleteLessonOutcome | null>(null);

  useEffect(() => {
    if (hydrated && !isLessonLocked) {
      markLessonInProgress(lesson.id);
    }
  }, [hydrated, isLessonLocked, lesson.id, markLessonInProgress]);

  const handleRetryLesson = () => {
    setCurrentIndex(0);
    setCorrectCount(0);
    setShowHint(false);
    setMcOptionId("");
    setFillValue("");
    setTfValue(null);
    setOrderedIds([]);
    setGradeResult(null);
    setCompletionOutcome(null);
  };

  const currentQuestion = questions[currentIndex];
  const outOfHearts = !practiceMode && profile.hearts <= 0;

  const isAnswerReady = useMemo(() => {
    if (!currentQuestion) return false;
    switch (currentQuestion.exerciseType) {
      case "multiple_choice":
        return mcOptionId.trim().length > 0;
      case "fill_blank":
        return fillValue.trim().length > 0;
      case "true_false":
        return tfValue !== null;
      case "ordering":
        return orderedIds.length === currentQuestion.payload.items.length;
    }
  }, [currentQuestion, mcOptionId, fillValue, tfValue, orderedIds]);

  const resetQuestionInputs = () => {
    setMcOptionId("");
    setFillValue("");
    setTfValue(null);
    setOrderedIds([]);
    setGradeResult(null);
    setShowHint(false);
  };

  const handleCheckAnswer = () => {
    if (!currentQuestion || gradeResult !== null) return;

    let userAnswer: UserAnswer;
    switch (currentQuestion.exerciseType) {
      case "multiple_choice":
        userAnswer = { type: "multiple_choice", selectedOptionId: mcOptionId };
        break;
      case "fill_blank":
        userAnswer = { type: "fill_blank", value: fillValue };
        break;
      case "true_false":
        userAnswer = { type: "true_false", value: Boolean(tfValue) };
        break;
      case "ordering":
        userAnswer = { type: "ordering", orderedItemIds: orderedIds };
        break;
    }

    const result = gradeQuestion(currentQuestion, userAnswer);
    setGradeResult(result);

    if (result.isCorrect) {
      playCorrectSound();
      setCorrectCount((prev) => prev + 1);
    } else {
      playIncorrectSound();
      loseHeart();
      recordMistake(currentQuestion.id, lesson.id);
    }
  };

  const handleNextStep = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      resetQuestionInputs();
      return;
    }

    const outcome = completeLessonSession({
      lessonId: lesson.id,
      correctCount,
      totalQuestions: questions.length,
      isPracticeSession: practiceMode,
    });
    setCompletionOutcome(outcome);

    // Audios de iluminación escalonada de estrellas + confirmación de fin de lección
    for (let s = 1; s <= outcome.crownsEarned; s += 1) {
      const starSlot = s as 1 | 2 | 3;
      window.setTimeout(() => {
        playStarIlluminateSound(starSlot);
      }, (s - 1) * 180);
    }
    playLessonCompleteAudio(outcome.crownsEarned, lesson.title);
  };

  const levelGuide = useMemo(
    () => getAvatarForLevel(subject?.levelSlug ?? "primaria"),
    [subject?.levelSlug]
  );

  // ================= GUARDIA DE LECCIÓN BLOQUEADA =================
  if (isLessonLocked && !completionOutcome) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-md rounded-3xl border-2 border-slate-200 bg-white p-6 sm:p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-slate-100 text-slate-500">
            <Lock className="h-8 w-8" />
          </div>
          <h1 className="mt-4 text-xl sm:text-2xl font-black text-slate-900">
            {subjectLockInfo.unlocked ? "Lección bloqueada" : "Materia bloqueada"}
          </h1>
          <p className="mt-2 text-sm font-semibold text-slate-600">
            {!subjectLockInfo.unlocked ? (
              <>
                Debes completar la materia anterior{" "}
                <span className="font-extrabold text-slate-900">
                  {subjectLockInfo.previousSubjectName ?? ""}
                </span>{" "}
                aprobando todas sus lecciones con al menos{" "}
                <strong>{MIN_PASSING_SCORE_PERCENT}%</strong> para desbloquear{" "}
                <span className="font-extrabold text-slate-900">
                  {subject?.name ?? "esta materia"}
                </span>
                .
              </>
            ) : (
              <>
                Debes completar y aprobar la lección anterior de{" "}
                <span className="font-extrabold text-slate-900">
                  {subject?.name ?? "esta materia"}
                </span>{" "}
                con al menos <strong>{MIN_PASSING_SCORE_PERCENT}%</strong> de
                aciertos para desbloquear estos ejercicios.
              </>
            )}
          </p>
          <Link href="/" className="btn-duo-primary mt-6 w-full">
            Volver a la Ruta de Aprendizaje
          </Link>
        </div>
      </div>
    );
  }

  // ================= PANTALLA FINAL DE VICTORIA =================
  if (completionOutcome) {
    const accuracy =
      questions.length > 0
        ? Math.round((correctCount / questions.length) * 100)
        : 100;

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-4 py-10">
        <div className="w-full max-w-lg rounded-3xl border-2 border-slate-200 bg-white p-6 sm:p-8 text-center shadow-sm">
          <div className="relative mx-auto flex flex-col items-center justify-center">
            <div className="absolute -inset-2 mx-auto h-36 w-36 sm:h-44 sm:w-44 rounded-full bg-gradient-to-b from-amber-100 via-emerald-50 to-transparent blur-md" />
            <EdulingoAvatar
              avatarId={levelGuide.id}
              variant="full"
              className="relative h-36 sm:h-44 w-auto"
            />
          </div>

          <h1 className="mt-3 text-2xl sm:text-3xl font-black text-slate-900">
            {completionOutcome.passed
              ? "¡Lección Aprobada!"
              : `Necesitas ≥${completionOutcome.requiredScorePercent}% para avanzar`}
          </h1>
          <p className="mt-1.5 text-sm font-semibold text-slate-500">
            {lesson.title} · {subject?.name ?? "EDULINGO"}
          </p>
          <div
            className={`mt-3 inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-extrabold ${
              completionOutcome.passed
                ? "bg-emerald-100 text-emerald-800"
                : "bg-rose-100 text-rose-700"
            }`}
          >
            {completionOutcome.passed
              ? `Lograste ${accuracy}% — ¡Siguiente lección desbloqueada!`
              : `Obtuviste ${accuracy}%. Alcanza ${completionOutcome.requiredScorePercent}% o más para desbloquear la siguiente lección.`}
          </div>

          {/* Ranking de 3 Estrellas con efecto de iluminación */}
          <div className="mt-5 flex flex-col items-center">
            <div className="flex items-center justify-center gap-3 rounded-2xl border-2 border-amber-200 bg-amber-50/70 px-6 py-3.5">
              {[1, 2, 3].map((slot) => {
                const earned = completionOutcome.crownsEarned >= slot;
                return (
                  <Star
                    key={slot}
                    style={
                      earned
                        ? { animationDelay: `${(slot - 1) * 180}ms` }
                        : undefined
                    }
                    className={`h-10 w-10 transition-all ${
                      earned
                        ? "star-illuminated fill-amber-400 text-amber-500"
                        : "fill-slate-100 text-slate-300"
                    }`}
                  />
                );
              })}
            </div>
            <p className="mt-2 text-xs font-extrabold text-amber-800">
              {completionOutcome.crownsEarned === 3
                ? "¡3 de 3 estrellas iluminadas! Completaste los 10 ejercicios sin errores."
                : completionOutcome.crownsEarned === 2
                ? "¡2 de 3 estrellas iluminadas! Respondiste correctamente la mayoría."
                : "1 de 3 estrellas iluminadas. Completa 10/10 para lograr las 3 estrellas."}
            </p>
            <button
              type="button"
              onClick={() =>
                speakStarsConfirmation(
                  completionOutcome.crownsEarned,
                  lesson.title
                )
              }
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-amber-300 bg-white px-3 py-1 text-xs font-extrabold text-amber-800 hover:bg-amber-50 transition-colors"
            >
              <Volume2 className="h-3.5 w-3.5" />
              <span>Escuchar confirmación de estrellas</span>
            </button>
          </div>

          {/* Métricas de recompensa */}
          <div className="mt-5 grid grid-cols-3 gap-3">
            <div className="rounded-2xl border-2 border-amber-200 bg-amber-50 p-3">
              <div className="text-[11px] font-extrabold uppercase text-amber-700">
                XP Ganado
              </div>
              <div className="mt-1 flex items-center justify-center gap-1 text-lg font-black text-amber-900">
                <Zap className="h-4 w-4 fill-amber-400 text-amber-500" />
                <span>+{completionOutcome.totalXpEarned}</span>
              </div>
            </div>

            <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-3">
              <div className="text-[11px] font-extrabold uppercase text-emerald-700">
                Aciertos
              </div>
              <div className="mt-1 text-lg font-black text-emerald-900">
                {correctCount}/{questions.length} ({accuracy}%)
              </div>
            </div>

            <div className="rounded-2xl border-2 border-orange-200 bg-orange-50 p-3">
              <div className="text-[11px] font-extrabold uppercase text-orange-700">
                Racha
              </div>
              <div className="mt-1 flex items-center justify-center gap-1 text-lg font-black text-orange-900">
                <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
                <span>{completionOutcome.newStreak} d</span>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            {!completionOutcome.passed && (
              <button
                type="button"
                onClick={handleRetryLesson}
                className="btn-duo-primary w-full"
              >
                <RotateCcw className="mr-1.5 h-4 w-4" />
                <span>Reintentar lección</span>
              </button>
            )}
            <Link
              href="/"
              className={`${
                completionOutcome.passed ? "btn-duo-primary" : "btn-duo-secondary"
              } w-full`}
            >
              {completionOutcome.passed ? "Continuar en la Ruta" : "Volver al mapa"}
            </Link>
            <Link href="/review" className="btn-duo-secondary w-full">
              Ir a Repaso
            </Link>
          </div>
        </div>
      </div>
    );
  }

  if (!currentQuestion) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center">
        <p className="text-base font-bold text-slate-600">
          Esta lección aún no tiene preguntas cargadas.
        </p>
        <Link href="/" className="btn-duo-primary mt-4">
          Volver al mapa
        </Link>
      </div>
    );
  }

  const progressPercent = Math.round(
    ((currentIndex + (gradeResult ? 1 : 0)) / questions.length) * 100
  );

  return (
    <div className="min-h-screen flex flex-col bg-white">
      {/* ================= BARRA SUPERIOR DE PROGRESO Y VIDAS ================= */}
      <header className="mx-auto flex w-full max-w-3xl items-center gap-4 px-4 pt-5 pb-3 sm:px-6">
        <Link
          href="/"
          aria-label="Salir de la lección"
          className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
        >
          <X className="h-6 w-6" />
        </Link>

        <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-100">
          <div
            className="h-full rounded-full bg-emerald-500 transition-all duration-300"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          />
        </div>

        {practiceMode ? (
          <div className="inline-flex items-center gap-1.5 rounded-xl bg-sky-50 border border-sky-200 px-3 py-1 text-xs font-extrabold text-sky-700">
            <ShieldCheck className="h-4 w-4" />
            <span>Práctica ∞</span>
          </div>
        ) : (
          <div className="inline-flex items-center gap-1.5 text-sm font-black text-rose-500">
            <Heart className="h-5 w-5 fill-rose-500" />
            <span>{profile.hearts}</span>
          </div>
        )}
      </header>

      {/* ================= MODAL DE SIN CORAZONES ================= */}
      {outOfHearts && gradeResult === null && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="w-full max-w-md rounded-3xl border-2 border-slate-200 bg-white p-6 text-center shadow-xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-100 text-rose-500">
              <Heart className="h-8 w-8" />
            </div>
            <h2 className="mt-4 text-xl font-black text-slate-900">
              ¡Te quedaste sin corazones!
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Activa el Modo Práctica sin pérdida de vidas para terminar esta
              lección o recarga tus corazones gratuitamente.
            </p>
            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() => togglePracticeMode(true)}
                className="btn-duo-primary w-full"
              >
                Continuar en Modo Práctica (∞)
              </button>
              <button
                type="button"
                onClick={() => refillAllHearts()}
                className="btn-duo-secondary w-full"
              >
                Recargar 5 corazones ahora
              </button>
              <Link
                href="/review"
                className="block pt-1 text-xs font-extrabold text-slate-500 hover:text-slate-800"
              >
                O gana corazones repasando tus errores →
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* ================= ÁREA CENTRAL DEL EJERCICIO ================= */}
      <main className="mx-auto flex w-full max-w-2xl flex-1 flex-col justify-center px-4 py-6 sm:px-6">
        <div
          className={`mb-4 flex items-center gap-3 rounded-2xl border-2 px-3.5 py-2.5 transition-colors ${
            gradeResult?.isCorrect
              ? "border-emerald-200 bg-emerald-50/70"
              : gradeResult && !gradeResult.isCorrect
              ? "border-rose-200 bg-rose-50/70"
              : `${levelGuide.badgeBorder} ${levelGuide.badgeBg}`
          }`}
        >
          <div className="h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border-2 border-white bg-white shadow-sm">
            <EdulingoAvatar
              avatarId={levelGuide.id}
              variant="portrait"
              className="h-full w-full"
            />
          </div>
          <div className="min-w-0 flex-1 text-xs">
            <div className="font-black text-slate-900">
              {levelGuide.name} ·{" "}
              <span className="font-bold text-slate-600">
                {subject?.name ?? lesson.title}
              </span>
            </div>
            <p className="mt-0.5 font-semibold text-slate-600 truncate">
              {gradeResult?.isCorrect
                ? "¡Excelente respuesta! Sigue con esa racha."
                : gradeResult && !gradeResult.isCorrect
                ? "Buen intento: revisa la explicación para dominarlo."
                : `${lesson.title} · Responde con calma y precisión`}
            </p>
          </div>
        </div>

        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-extrabold text-emerald-700">
            <Sparkles className="h-3.5 w-3.5" />
            <span>
              Pregunta {currentIndex + 1} de {questions.length}
            </span>
          </span>

          {currentQuestion.hint && (
            <button
              type="button"
              onClick={() => setShowHint((prev) => !prev)}
              className="inline-flex items-center gap-1 rounded-xl border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-extrabold text-amber-800 hover:bg-amber-100"
            >
              <Lightbulb className="h-3.5 w-3.5" />
              <span>{showHint ? "Ocultar pista" : "Ver pista"}</span>
            </button>
          )}
        </div>

        <h1 className="text-xl sm:text-2xl font-black leading-snug text-slate-900">
          {currentQuestion.prompt}
        </h1>

        {showHint && currentQuestion.hint && (
          <div className="mt-3 rounded-2xl border border-amber-200 bg-amber-50/80 px-4 py-2.5 text-xs font-semibold text-amber-900">
            💡 <strong>Pista:</strong> {currentQuestion.hint}
          </div>
        )}

        <ExerciseIllustration
          prompt={currentQuestion.prompt}
          exerciseType={currentQuestion.exerciseType}
          subject={subject}
        />

        <div className="mt-5">
          {currentQuestion.exerciseType === "multiple_choice" && (
            <MultipleChoiceCard
              question={currentQuestion}
              selectedOptionId={mcOptionId}
              onSelect={setMcOptionId}
              locked={gradeResult !== null}
            />
          )}

          {currentQuestion.exerciseType === "fill_blank" && (
            <FillBlankCard
              question={currentQuestion}
              value={fillValue}
              onChange={setFillValue}
              locked={gradeResult !== null}
            />
          )}

          {currentQuestion.exerciseType === "true_false" && (
            <TrueFalseCard
              question={currentQuestion}
              selectedValue={tfValue}
              onSelect={setTfValue}
              locked={gradeResult !== null}
            />
          )}

          {currentQuestion.exerciseType === "ordering" && (
            <OrderingCard
              question={currentQuestion}
              orderedIds={orderedIds}
              onChangeOrder={setOrderedIds}
              locked={gradeResult !== null}
            />
          )}
        </div>
      </main>

      {/* ================= BANDEJA INFERIOR DE VALIDACIÓN / FEEDBACK ================= */}
      <footer
        className={`border-t-2 transition-colors ${
          gradeResult === null
            ? "border-slate-200 bg-white"
            : gradeResult.isCorrect
            ? "border-emerald-300 bg-emerald-50"
            : "border-rose-300 bg-rose-50"
        }`}
      >
        <div className="mx-auto flex max-w-3xl flex-col gap-4 px-4 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          {gradeResult ? (
            <div className="flex items-start gap-3">
              {gradeResult.isCorrect ? (
                <CheckCircle2 className="mt-0.5 h-7 w-7 shrink-0 text-emerald-600" />
              ) : (
                <XCircle className="mt-0.5 h-7 w-7 shrink-0 text-rose-600" />
              )}
              <div>
                <div
                  className={`text-base font-black ${
                    gradeResult.isCorrect ? "text-emerald-900" : "text-rose-900"
                  }`}
                >
                  {gradeResult.feedbackTitle}
                </div>
                <p
                  className={`mt-0.5 text-xs sm:text-sm font-medium leading-relaxed ${
                    gradeResult.isCorrect ? "text-emerald-800" : "text-rose-800"
                  }`}
                >
                  {gradeResult.explanation}
                </p>
              </div>
            </div>
          ) : (
            <div className="hidden sm:block text-xs font-bold text-slate-400">
              Responde el ejercicio y presiona Comprobar
            </div>
          )}

          {gradeResult === null ? (
            <button
              type="button"
              disabled={!isAnswerReady}
              onClick={handleCheckAnswer}
              className="btn-duo-primary w-full sm:w-auto sm:min-w-[180px] disabled:cursor-not-allowed disabled:border-slate-300 disabled:bg-slate-200 disabled:text-slate-400"
            >
              Comprobar
            </button>
          ) : (
            <button
              type="button"
              onClick={handleNextStep}
              className={`inline-flex w-full sm:w-auto sm:min-w-[180px] items-center justify-center rounded-2xl px-6 py-3 font-extrabold text-white border-b-4 transition-all active:translate-y-1 active:border-b-0 ${
                gradeResult.isCorrect
                  ? "bg-emerald-500 border-emerald-700 hover:bg-emerald-400"
                  : "bg-rose-500 border-rose-700 hover:bg-rose-400"
              }`}
            >
              {currentIndex + 1 < questions.length
                ? "Continuar"
                : "Finalizar lección"}
            </button>
          )}
        </div>
      </footer>
    </div>
  );
}
