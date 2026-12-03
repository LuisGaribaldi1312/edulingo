"use client";

import React, { useMemo, useState } from "react";
import {
  Atom,
  BookOpen,
  Calculator,
  CheckCircle2,
  Clock,
  Code2,
  Compass,
  Crown,
  Flame,
  Globe,
  GraduationCap,
  Heart,
  Layers,
  Leaf,
  Lock,
  PenTool,
  PieChart,
  Play,
  Sparkles,
  TrendingUp,
  Zap,
} from "lucide-react";
import type {
  AcademicLevelId,
  Lesson,
  Level,
  Question,
  QuestionType,
  Subject,
  Unit,
} from "@/types";

interface EdulingoPortalShellProps {
  levels: readonly Level[];
  subjects: readonly Subject[];
  units: readonly Unit[];
  lessons: readonly Lesson[];
  questions: readonly Question[];
}

const LEVEL_STYLES: Record<
  AcademicLevelId,
  {
    headerGradient: string;
    activeTab: string;
    nodeActive: string;
    accentBorder: string;
    pillBg: string;
    pillText: string;
  }
> = {
  primaria: {
    headerGradient: "from-emerald-500 to-teal-600",
    activeTab:
      "bg-emerald-500 text-white border-emerald-700 shadow-sm",
    nodeActive:
      "bg-emerald-500 border-emerald-700 hover:bg-emerald-400 text-white",
    accentBorder: "border-emerald-500 bg-emerald-50/70",
    pillBg: "bg-emerald-100",
    pillText: "text-emerald-800",
  },
  secundaria: {
    headerGradient: "from-sky-500 to-blue-600",
    activeTab: "bg-sky-500 text-white border-sky-700 shadow-sm",
    nodeActive: "bg-sky-500 border-sky-700 hover:bg-sky-400 text-white",
    accentBorder: "border-sky-500 bg-sky-50/70",
    pillBg: "bg-sky-100",
    pillText: "text-sky-800",
  },
  preparatoria: {
    headerGradient: "from-violet-500 to-purple-600",
    activeTab: "bg-violet-500 text-white border-violet-700 shadow-sm",
    nodeActive:
      "bg-violet-500 border-violet-700 hover:bg-violet-400 text-white",
    accentBorder: "border-violet-500 bg-violet-50/70",
    pillBg: "bg-violet-100",
    pillText: "text-violet-800",
  },
  universidad: {
    headerGradient: "from-amber-500 to-orange-600",
    activeTab: "bg-amber-500 text-white border-amber-700 shadow-sm",
    nodeActive: "bg-amber-500 border-amber-700 hover:bg-amber-400 text-white",
    accentBorder: "border-amber-500 bg-amber-50/70",
    pillBg: "bg-amber-100",
    pillText: "text-amber-900",
  },
};

const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
  multiple_choice: "Opción Múltiple",
  fill_blank: "Completar Espacio",
  true_false: "Verdadero / Falso + Justificación",
  ordering: "Ordenar Pasos",
};

function renderIcon(iconName: string, className = "h-5 w-5") {
  switch (iconName) {
    case "Sparkles":
      return <Sparkles className={className} />;
    case "Compass":
      return <Compass className={className} />;
    case "Atom":
      return <Atom className={className} />;
    case "GraduationCap":
      return <GraduationCap className={className} />;
    case "PieChart":
      return <PieChart className={className} />;
    case "Leaf":
      return <Leaf className={className} />;
    case "Calculator":
      return <Calculator className={className} />;
    case "Globe":
      return <Globe className={className} />;
    case "Zap":
      return <Zap className={className} />;
    case "PenTool":
      return <PenTool className={className} />;
    case "Code2":
      return <Code2 className={className} />;
    case "TrendingUp":
      return <TrendingUp className={className} />;
    default:
      return <BookOpen className={className} />;
  }
}

export function EdulingoPortalShell({
  levels,
  subjects,
  units,
  lessons,
  questions,
}: EdulingoPortalShellProps) {
  const [selectedLevelId, setSelectedLevelId] =
    useState<AcademicLevelId>("primaria");

  const levelSubjects = useMemo(
    () =>
      subjects
        .filter((s) => s.levelId === selectedLevelId)
        .sort((a, b) => a.orderIndex - b.orderIndex),
    [subjects, selectedLevelId]
  );

  const [selectedSubjectId, setSelectedSubjectId] = useState<string>(
    "subj-prim-mate"
  );

  const activeSubject = useMemo(() => {
    const match = levelSubjects.find((s) => s.id === selectedSubjectId);
    return match ?? levelSubjects[0];
  }, [levelSubjects, selectedSubjectId]);

  const activeLevel = useMemo(
    () => levels.find((l) => l.id === selectedLevelId) ?? levels[0]!,
    [levels, selectedLevelId]
  );

  const subjectUnits = useMemo(() => {
    if (!activeSubject) return [];
    return units
      .filter((u) => u.subjectId === activeSubject.id)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }, [units, activeSubject]);

  const subjectLessons = useMemo(() => {
    const unitIds = new Set(subjectUnits.map((u) => u.id));
    return lessons
      .filter((l) => unitIds.has(l.unitId))
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }, [lessons, subjectUnits]);

  const [selectedLessonId, setSelectedLessonId] = useState<string>(
    "les-prim-frac-1"
  );

  const activeLesson = useMemo(() => {
    const match = subjectLessons.find((l) => l.id === selectedLessonId);
    return match ?? subjectLessons[0];
  }, [subjectLessons, selectedLessonId]);

  const lessonQuestions = useMemo(() => {
    if (!activeLesson) return [];
    return questions
      .filter((q) => q.lessonId === activeLesson.id)
      .sort((a, b) => a.orderIndex - b.orderIndex);
  }, [questions, activeLesson]);

  const [activeQuestionIndex, setActiveQuestionIndex] = useState<number>(0);
  const [showAnswerExplanation, setShowAnswerExplanation] =
    useState<boolean>(false);
  const [selectedPreviewAnswer, setSelectedPreviewAnswer] =
    useState<string>("");

  const currentQuestion = lessonQuestions[activeQuestionIndex] ?? lessonQuestions[0];
  const palette = LEVEL_STYLES[selectedLevelId];

  const handleSelectLevel = (levelId: AcademicLevelId) => {
    setSelectedLevelId(levelId);
    const firstSubj = subjects.find((s) => s.levelId === levelId);
    if (firstSubj) {
      setSelectedSubjectId(firstSubj.id);
      const firstUnit = units.find((u) => u.subjectId === firstSubj.id);
      const firstLesson = firstUnit
        ? lessons.find((l) => l.unitId === firstUnit.id)
        : undefined;
      if (firstLesson) {
        setSelectedLessonId(firstLesson.id);
      }
    }
    setActiveQuestionIndex(0);
    setShowAnswerExplanation(false);
    setSelectedPreviewAnswer("");
  };

  const handleSelectSubject = (subjectId: string) => {
    setSelectedSubjectId(subjectId);
    const firstUnit = units.find((u) => u.subjectId === subjectId);
    const firstLesson = firstUnit
      ? lessons.find((l) => l.unitId === firstUnit.id)
      : undefined;
    if (firstLesson) {
      setSelectedLessonId(firstLesson.id);
    }
    setActiveQuestionIndex(0);
    setShowAnswerExplanation(false);
    setSelectedPreviewAnswer("");
  };

  const handleSelectLesson = (lessonId: string) => {
    setSelectedLessonId(lessonId);
    setActiveQuestionIndex(0);
    setShowAnswerExplanation(false);
    setSelectedPreviewAnswer("");
  };

  // Zig-zag horizontal offsets estilo Duolingo para los nodos de la ruta
  const nodeOffsets = ["translate-x-0", "-translate-x-8", "translate-x-8"];

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* ================= BARRA SUPERIOR GAMIFICADA (HUD) ================= */}
      <header className="sticky top-0 z-30 border-b-2 border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          {/* Logo EDULINGO */}
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-emerald-500 text-white border-b-4 border-emerald-700 shadow-sm">
              <GraduationCap className="h-6 w-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-xl font-black tracking-tight text-slate-900">
                  EDULINGO
                </span>
                <span className="hidden sm:inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-extrabold text-emerald-800">
                  Fase 1 · Portal Base
                </span>
              </div>
              <p className="text-xs font-medium text-slate-500 hidden md:block">
                Primaria · Secundaria · Preparatoria · Universidad
              </p>
            </div>
          </div>

          {/* Estadísticas de Gamificación */}
          <div className="flex items-center gap-2 sm:gap-4">
            <div
              title="Racha diaria"
              className="flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-orange-50 px-3 py-1.5 text-sm font-extrabold text-orange-600"
            >
              <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
              <span>3</span>
              <span className="hidden sm:inline text-xs font-bold text-orange-700">
                días
              </span>
            </div>

            <div
              title="Puntos de Experiencia (XP)"
              className="flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-amber-50 px-3 py-1.5 text-sm font-extrabold text-amber-600"
            >
              <Zap className="h-4 w-4 fill-amber-400 text-amber-500" />
              <span>140 XP</span>
            </div>

            <div
              title="Vidas disponibles"
              className="flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-rose-50 px-3 py-1.5 text-sm font-extrabold text-rose-600"
            >
              <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
              <span>{activeLevel.defaultMaxHearts}</span>
            </div>
          </div>
        </div>
      </header>

      {/* ================= SELECTOR DE NIVEL ACADÉMICO ================= */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-sm font-extrabold uppercase tracking-wider text-slate-400">
                1. Selecciona tu Nivel Educativo
              </h1>
            </div>
            <span
              className={`inline-flex items-center gap-1.5 self-start rounded-full px-3 py-1 text-xs font-extrabold ${palette.pillBg} ${palette.pillText}`}
            >
              Multiplicador XP del nivel: {activeLevel.xpMultiplier.toFixed(2)}x
            </span>
          </div>

          <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
            {levels.map((lvl) => {
              const isSelected = lvl.id === selectedLevelId;
              const style = LEVEL_STYLES[lvl.id];
              return (
                <button
                  key={lvl.id}
                  type="button"
                  onClick={() => handleSelectLevel(lvl.id)}
                  className={`flex items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3 text-left transition-all active:translate-y-0.5 ${
                    isSelected
                      ? style.activeTab
                      : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                      isSelected ? "bg-white/20 text-white" : "bg-slate-100 text-slate-700"
                    }`}
                  >
                    {renderIcon(lvl.theme.iconName, "h-5 w-5")}
                  </div>
                  <div className="min-w-0">
                    <div className="font-extrabold leading-tight truncate">
                      {lvl.name}
                    </div>
                    <div
                      className={`text-xs font-semibold truncate ${
                        isSelected ? "text-white/85" : "text-slate-400"
                      }`}
                    >
                      {lvl.shortLabel}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================= CONTENIDO PRINCIPAL EN 3 COLUMNAS ================= */}
      <main className="mx-auto grid w-full max-w-7xl flex-1 grid-cols-1 gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* COLUMNA IZQUIERDA: Materias del Nivel + Hoja de Ruta del Proyecto */}
        <aside className="space-y-6 lg:col-span-4">
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                2. Materias de {activeLevel.name}
              </h2>
              <span className="text-xs font-bold text-slate-500">
                {levelSubjects.length} rutas
              </span>
            </div>

            <p className="mb-4 text-xs leading-relaxed text-slate-600 bg-slate-50 rounded-xl p-3 border border-slate-100">
              <strong className="text-slate-800">Enfoque pedagógico:</strong>{" "}
              {activeLevel.pedagogicalFocus}
            </p>

            <div className="space-y-3">
              {levelSubjects.map((subj) => {
                const isSelected = activeSubject?.id === subj.id;
                return (
                  <button
                    key={subj.id}
                    type="button"
                    onClick={() => handleSelectSubject(subj.id)}
                    className={`w-full rounded-2xl border-2 p-4 text-left transition-all ${
                      isSelected
                        ? `${palette.accentBorder} border-b-4 shadow-sm`
                        : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                        style={{ backgroundColor: subj.accentColor }}
                      >
                        {renderIcon(subj.iconName, "h-5 w-5")}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="font-extrabold text-slate-900 leading-snug">
                            {subj.name}
                          </h3>
                        </div>
                        <p className="mt-1 text-xs text-slate-600 line-clamp-2">
                          {subj.description}
                        </p>
                        <div className="mt-2.5 flex items-center gap-3 text-[11px] font-bold text-slate-500">
                          <span className="uppercase tracking-wider">
                            {subj.category}
                          </span>
                          <span>•</span>
                          <span>~{subj.estimatedHours} h estimadas</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Tarjeta de Estado de Fases de Ingeniería */}
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-3">
              <Layers className="h-4 w-4 text-emerald-600" />
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                Avance Incremental de EDULINGO
              </h2>
            </div>
            <ul className="space-y-2.5 text-xs">
              <li className="flex items-start gap-2.5 rounded-xl bg-emerald-50 p-2.5 text-emerald-900 border border-emerald-200">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 mt-0.5" />
                <div>
                  <span className="font-extrabold">Fase 1 (Actual):</span>{" "}
                  Tipos estrictos, esquema SQL Supabase + RLS, catálogo 4 niveles y vista viva del portal.
                </div>
              </li>
              <li className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-2.5 text-slate-600 border border-slate-200/80">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-black text-slate-700 mt-0.5">
                  2
                </span>
                <div>
                  <span className="font-bold text-slate-800">Fase 2:</span>{" "}
                  Motor evaluador Zod, cálculo real de XP/rachas/coronas, cola Leitner y tests unitarios.
                </div>
              </li>
              <li className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-2.5 text-slate-600 border border-slate-200/80">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-black text-slate-700 mt-0.5">
                  3
                </span>
                <div>
                  <span className="font-bold text-slate-800">Fase 3:</span>{" "}
                  Reproductor jugable completo con vidas, sonidos/animación, cronómetro y vista de Perfil.
                </div>
              </li>
              <li className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-2.5 text-slate-600 border border-slate-200/80">
                <span className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-slate-200 text-[10px] font-black text-slate-700 mt-0.5">
                  4
                </span>
                <div>
                  <span className="font-bold text-slate-800">Fase 4:</span>{" "}
                  Auth + persistencia real en Supabase PostgreSQL e instalador PWA offline-ready.
                </div>
              </li>
            </ul>
          </div>
        </aside>

        {/* COLUMNA CENTRAL: Árbol / Ruta de Lecciones estilo Duolingo */}
        <section className="lg:col-span-4 space-y-5">
          {subjectUnits.map((unit) => {
            const unitLessons = subjectLessons.filter(
              (l) => l.unitId === unit.id
            );

            return (
              <div
                key={unit.id}
                className="rounded-3xl border-2 border-slate-200 bg-white overflow-hidden shadow-sm"
              >
                {/* Banner de Unidad */}
                <div
                  className={`bg-gradient-to-r ${palette.headerGradient} p-5 text-white`}
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-white/80">
                    Ruta de Aprendizaje
                  </div>
                  <h2 className="mt-1 text-lg font-black leading-snug">
                    {unit.title}
                  </h2>
                  <p className="mt-1 text-xs text-white/90">{unit.subtitle}</p>
                </div>

                {/* Camino serpenteante de Nodos */}
                <div className="relative flex flex-col items-center py-8 px-4 space-y-7 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:18px_18px]">
                  {unitLessons.map((lesson, idx) => {
                    const isUnlocked =
                      lesson.prerequisiteLessonIds.length === 0;
                    const isSelected = activeLesson?.id === lesson.id;
                    const offsetClass =
                      nodeOffsets[idx % nodeOffsets.length] ?? "translate-x-0";

                    return (
                      <div
                        key={lesson.id}
                        className={`flex flex-col items-center transition-transform ${offsetClass}`}
                      >
                        {/* Etiqueta flotante superior en el primer nodo disponible */}
                        {idx === 0 && (
                          <div className="mb-2 animate-bounce rounded-xl border-2 border-slate-200 bg-white px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-emerald-600 shadow-sm">
                            ¡Empezar aquí!
                          </div>
                        )}

                        <button
                          type="button"
                          onClick={() => handleSelectLesson(lesson.id)}
                          className={`relative flex h-20 w-20 items-center justify-center rounded-full border-b-[6px] transition-all active:translate-y-1 active:border-b-2 ${
                            isUnlocked
                              ? palette.nodeActive
                              : "bg-slate-200 border-slate-300 text-slate-500 hover:bg-slate-300/70"
                          } ${
                            isSelected
                              ? "ring-4 ring-offset-4 ring-slate-900/20 scale-105"
                              : ""
                          }`}
                          aria-label={lesson.title}
                        >
                          {isUnlocked ? (
                            <Play className="h-8 w-8 fill-current ml-0.5" />
                          ) : (
                            <Lock className="h-7 w-7" />
                          )}

                          {/* Corona de dominio */}
                          <span className="absolute -bottom-1 -right-1 flex h-7 w-7 items-center justify-center rounded-full border-2 border-white bg-amber-400 text-amber-950 shadow">
                            <Crown className="h-3.5 w-3.5 fill-current" />
                          </span>
                        </button>

                        {/* Tarjeta compacta del nodo */}
                        <div className="mt-2.5 max-w-[220px] text-center">
                          <div className="text-sm font-extrabold text-slate-800 leading-tight">
                            {lesson.title}
                          </div>
                          <div className="mt-1 flex flex-wrap items-center justify-center gap-1.5 text-[11px] font-bold text-slate-500">
                            <span className="rounded-md bg-amber-100 px-1.5 py-0.5 text-amber-800">
                              +{lesson.baseXpReward} XP
                            </span>
                            <span>• {lesson.estimatedMinutes} min</span>
                            {lesson.isTimedChallenge && (
                              <span className="inline-flex items-center gap-0.5 rounded-md bg-sky-100 px-1.5 py-0.5 text-sky-800">
                                <Clock className="h-3 w-3" />
                                {lesson.timeLimitSeconds}s
                              </span>
                            )}
                          </div>
                          <div className="mt-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            Estado inicial:{" "}
                            {isUnlocked ? "Disponible" : "Bloqueada (Prerreq.)"}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>

        {/* COLUMNA DERECHA: Vista Previa Interactiva del Motor de Ejercicios */}
        <section className="lg:col-span-4">
          <div className="sticky top-24 rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
            {activeLesson && currentQuestion ? (
              <>
                <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
                  <div>
                    <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-600">
                      Vista Previa de Micro-Lección
                    </span>
                    <h3 className="text-base font-black text-slate-900">
                      {activeLesson.title}
                    </h3>
                  </div>
                  <span className="rounded-xl bg-slate-100 px-2.5 py-1 text-xs font-extrabold text-slate-700">
                    {activeQuestionIndex + 1} / {lessonQuestions.length}
                  </span>
                </div>

                {/* Barra de progreso tipo Duolingo */}
                <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                    style={{
                      width: `${
                        ((activeQuestionIndex + 1) /
                          Math.max(lessonQuestions.length, 1)) *
                        100
                      }%`,
                    }}
                  />
                </div>

                {/* Metadatos del reactivo */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span
                    className={`rounded-lg px-2.5 py-1 text-xs font-extrabold ${palette.pillBg} ${palette.pillText}`}
                  >
                    {QUESTION_TYPE_LABELS[currentQuestion.type]}
                  </span>
                  <span className="rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-bold text-slate-600 capitalize">
                    Dificultad: {currentQuestion.difficulty}
                  </span>
                  <span className="rounded-lg bg-amber-50 px-2.5 py-1 text-xs font-extrabold text-amber-700">
                    +{currentQuestion.points} pts
                  </span>
                </div>

                {/* Enunciado */}
                <p className="mt-4 text-sm font-extrabold leading-relaxed text-slate-900">
                  {currentQuestion.prompt}
                </p>

                {currentQuestion.contextSnippet && (
                  <pre className="mt-3 overflow-x-auto rounded-2xl border border-slate-200 bg-slate-900 p-3 text-xs font-mono text-emerald-300">
                    {currentQuestion.contextSnippet}
                  </pre>
                )}

                {/* Renderizado según el tipo de ejercicio */}
                <div className="mt-4 space-y-2.5">
                  {currentQuestion.type === "multiple_choice" &&
                    currentQuestion.payload.options.map((opt) => {
                      const isPicked = selectedPreviewAnswer === opt.id;
                      const isCorrect =
                        opt.id === currentQuestion.payload.correctOptionId;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setSelectedPreviewAnswer(opt.id);
                            setShowAnswerExplanation(true);
                          }}
                          className={`w-full rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-xs font-bold transition-all ${
                            showAnswerExplanation && isCorrect
                              ? "border-emerald-500 bg-emerald-50 text-emerald-900"
                              : showAnswerExplanation && isPicked && !isCorrect
                              ? "border-rose-400 bg-rose-50 text-rose-900"
                              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                          }`}
                        >
                          {opt.text}
                        </button>
                      );
                    })}

                  {currentQuestion.type === "fill_blank" && (
                    <div className="space-y-3">
                      <div className="rounded-2xl border-2 border-dashed border-slate-300 bg-slate-50 p-3.5 text-xs font-bold text-slate-800">
                        {currentQuestion.payload.templateWithBlank.replace(
                          "{{blank}}",
                          selectedPreviewAnswer
                            ? `[ ${selectedPreviewAnswer} ]`
                            : "_______"
                        )}
                      </div>
                      {currentQuestion.payload.wordBank ? (
                        <div className="flex flex-wrap gap-2">
                          {currentQuestion.payload.wordBank.map((word) => (
                            <button
                              key={word}
                              type="button"
                              onClick={() => {
                                setSelectedPreviewAnswer(word);
                                setShowAnswerExplanation(true);
                              }}
                              className={`rounded-xl border-2 border-b-4 px-3 py-1.5 text-xs font-extrabold transition-all ${
                                selectedPreviewAnswer === word
                                  ? "border-sky-600 bg-sky-500 text-white"
                                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                              }`}
                            >
                              {word}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <input
                          type="text"
                          value={selectedPreviewAnswer}
                          onChange={(e) =>
                            setSelectedPreviewAnswer(e.target.value)
                          }
                          placeholder={
                            currentQuestion.payload.placeholder ??
                            "Escribe tu respuesta..."
                          }
                          className="w-full rounded-xl border-2 border-slate-200 px-3 py-2 text-xs font-bold focus:border-sky-500 focus:outline-none"
                        />
                      )}
                    </div>
                  )}

                  {currentQuestion.type === "true_false" && (
                    <div className="space-y-2.5">
                      <div className="rounded-2xl bg-slate-50 border border-slate-200 p-3 text-xs font-semibold italic text-slate-700">
                        «{currentQuestion.payload.statement}»
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        {[
                          { label: "Verdadero", val: "true" },
                          { label: "Falso", val: "false" },
                        ].map((btn) => (
                          <button
                            key={btn.val}
                            type="button"
                            onClick={() => {
                              setSelectedPreviewAnswer(btn.val);
                              setShowAnswerExplanation(true);
                            }}
                            className={`rounded-2xl border-2 border-b-4 py-2.5 text-xs font-extrabold ${
                              selectedPreviewAnswer === btn.val
                                ? "border-violet-700 bg-violet-500 text-white"
                                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
                            }`}
                          >
                            {btn.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {currentQuestion.type === "ordering" && (
                    <div className="space-y-2">
                      <p className="text-[11px] font-semibold text-slate-500">
                        Elementos a ordenar en el motor interactivo:
                      </p>
                      {currentQuestion.payload.items.map((item, idx) => (
                        <div
                          key={item.id}
                          className="flex items-center gap-2.5 rounded-2xl border-2 border-slate-200 bg-slate-50 px-3.5 py-2.5 text-xs font-bold text-slate-700"
                        >
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-lg bg-white border border-slate-200 text-[11px] font-black text-slate-500">
                            {idx + 1}
                          </span>
                          <span>{item.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Botón para revelar explicación pedagógica */}
                <div className="mt-4 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setShowAnswerExplanation((prev) => !prev)}
                    className="text-xs font-extrabold text-emerald-700 underline-offset-2 hover:underline"
                  >
                    {showAnswerExplanation
                      ? "Ocultar retroalimentación"
                      : "Ver respuesta y explicación"}
                  </button>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      disabled={activeQuestionIndex === 0}
                      onClick={() => {
                        setActiveQuestionIndex((i) => Math.max(0, i - 1));
                        setShowAnswerExplanation(false);
                        setSelectedPreviewAnswer("");
                      }}
                      className="rounded-xl border-2 border-slate-200 px-3 py-1.5 text-xs font-extrabold text-slate-600 disabled:opacity-40 hover:bg-slate-50"
                    >
                      Anterior
                    </button>
                    <button
                      type="button"
                      disabled={
                        activeQuestionIndex >= lessonQuestions.length - 1
                      }
                      onClick={() => {
                        setActiveQuestionIndex((i) =>
                          Math.min(lessonQuestions.length - 1, i + 1)
                        );
                        setShowAnswerExplanation(false);
                        setSelectedPreviewAnswer("");
                      }}
                      className="rounded-xl bg-emerald-500 border-b-2 border-emerald-700 px-3 py-1.5 text-xs font-extrabold text-white disabled:opacity-40 hover:bg-emerald-400"
                    >
                      Siguiente
                    </button>
                  </div>
                </div>

                {/* Caja de retroalimentación inmediata */}
                {showAnswerExplanation && (
                  <div className="mt-4 rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-3.5 text-xs text-emerald-950">
                    <div className="font-black text-emerald-800 mb-1">
                      Explicación formativa:
                    </div>
                    <p className="leading-relaxed">
                      {currentQuestion.explanation}
                    </p>
                  </div>
                )}
              </>
            ) : (
              <p className="text-sm text-slate-500">
                Selecciona una lección del árbol para previsualizar sus reactivos.
              </p>
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
