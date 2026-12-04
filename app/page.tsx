"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  Award,
  Flame,
  Heart,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  AvatarCoachBanner,
  EdulingoAvatar,
  getAvatarForLevel,
  usePreferredAvatar,
} from "@/components/brand/EdulingoAvatar";
import { LessonPathTree } from "@/components/path/LessonPathTree";
import { LevelSelector } from "@/components/path/LevelSelector";
import { SubjectSelector } from "@/components/path/SubjectSelector";
import { GamificationHud } from "@/components/ui/GamificationHud";
import {
  SEED_LESSONS,
  SEED_LEVELS,
  SEED_SUBJECTS,
  SEED_UNITS,
} from "@/data/seed";
import {
  getNextRecommendedLesson,
  resolveLessonsWithStatus,
  resolveSubjectsWithLockStatus,
} from "@/lib/progression";
import { useEdulingo } from "@/lib/store/edulingo-store";
import type { UniversityCareerSlug } from "@/types/edulingo";

export default function HomePage() {
  const {
    profile,
    studentLevel,
    practiceMode,
    progressList,
    pendingMistakesCount,
    activeSubjectId,
    justCompletedLessonId,
    clearJustCompletedLesson,
    setActiveLevel,
    setActiveSubject,
    togglePracticeMode,
    refillAllHearts,
  } = useEdulingo();

  const [activeCareer, setActiveCareer] = useState<UniversityCareerSlug>(
    "ingenieria-computacion"
  );

  const activeLevel = useMemo(
    () =>
      SEED_LEVELS.find((l) => l.slug === profile.activeLevelSlug) ??
      SEED_LEVELS[0]!,
    [profile.activeLevelSlug]
  );

  const levelSubjects = useMemo(() => {
    const byLevel = SEED_SUBJECTS.filter(
      (s) => s.levelSlug === activeLevel.slug
    );
    const filtered =
      activeLevel.slug === "universidad"
        ? byLevel.filter((s) => s.careerSlug === activeCareer)
        : byLevel;
    return filtered.sort((a, b) => a.orderIndex - b.orderIndex);
  }, [activeLevel.slug, activeCareer]);

  const subjectLockStatuses = useMemo(
    () =>
      resolveSubjectsWithLockStatus(
        levelSubjects,
        SEED_UNITS,
        SEED_LESSONS,
        progressList
      ),
    [levelSubjects, progressList]
  );

  const selectedSubject = useMemo(() => {
    const unlockedIds = new Set(
      subjectLockStatuses.filter((s) => s.isUnlocked).map((s) => s.subjectId)
    );
    const candidate = levelSubjects.find((s) => s.id === activeSubjectId);
    if (candidate && unlockedIds.has(candidate.id)) {
      return candidate;
    }
    return (
      levelSubjects.find((s) => unlockedIds.has(s.id)) ?? levelSubjects[0]
    );
  }, [levelSubjects, activeSubjectId, subjectLockStatuses]);

  const subjectUnits = useMemo(() => {
    if (!selectedSubject) return [];
    return SEED_UNITS.filter((u) => u.subjectId === selectedSubject.id).sort(
      (a, b) => a.orderIndex - b.orderIndex
    );
  }, [selectedSubject]);

  const allSubjectResolvedLessons = useMemo(() => {
    const unitIds = new Set(subjectUnits.map((u) => u.id));
    const raw = SEED_LESSONS.filter((l) => unitIds.has(l.unitId));
    return resolveLessonsWithStatus(raw, progressList);
  }, [subjectUnits, progressList]);

  const nextRecommended = useMemo(
    () => getNextRecommendedLesson(allSubjectResolvedLessons),
    [allSubjectResolvedLessons]
  );

  const levelGuide = useMemo(
    () => getAvatarForLevel(activeLevel.slug),
    [activeLevel.slug]
  );
  const { avatarId: preferredAvatarId } = usePreferredAvatar();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <GamificationHud />

      <LevelSelector
        levels={SEED_LEVELS}
        activeSlug={activeLevel.slug}
        onSelect={setActiveLevel}
      />

      <main className="grid w-full flex-1 grid-cols-1 gap-5 px-3 py-5 pb-24 sm:px-6 lg:grid-cols-12 lg:gap-6 lg:px-8 md:pb-8">
        {/* Columna Izquierda: Selector de Materia con barra de dominio */}
        <aside className="lg:col-span-4 xl:col-span-3 space-y-6">
          <SubjectSelector
            level={activeLevel}
            subjects={levelSubjects}
            units={SEED_UNITS}
            lessons={SEED_LESSONS}
            progressList={progressList}
            activeSubjectId={selectedSubject?.id ?? ""}
            activeCareer={activeCareer}
            onSelectCareer={(career) => {
              setActiveCareer(career);
              const firstOfCareer = SEED_SUBJECTS.find(
                (s) =>
                  s.levelSlug === "universidad" && s.careerSlug === career
              );
              if (firstOfCareer) {
                setActiveSubject("universidad", firstOfCareer.id);
              }
            }}
            onSelectSubject={(subjectId) =>
              setActiveSubject(activeLevel.slug, subjectId)
            }
          />
        </aside>

        {/* Columna Central: Árbol interactivo de nodos estilo Duolingo */}
        <section className="lg:col-span-5 xl:col-span-6 space-y-6">
          <AvatarCoachBanner
            avatarId={levelGuide.id}
            title={
              selectedSubject
                ? `Tema activo: ${selectedSubject.name}`
                : levelGuide.role
            }
            message={
              nextRecommended
                ? `Siguiente paso: "${nextRecommended.title}". ¡Vamos por las 3 estrellas!`
                : levelGuide.motto
            }
            variant="bust"
          />
          {subjectUnits.map((unit) => {
            const unitLessons = allSubjectResolvedLessons.filter(
              (l) => l.unitId === unit.id
            );
            return (
              <LessonPathTree
                key={unit.id}
                levelSlug={activeLevel.slug}
                unit={unit}
                lessons={unitLessons}
                recommendedLessonId={nextRecommended?.id ?? null}
                justCompletedLessonId={justCompletedLessonId}
                onAnimationConsumed={clearJustCompletedLesson}
              />
            );
          })}
        </section>

        {/* Columna Derecha: Panel de Progreso, Misiones y Repaso Espaciado */}
        <aside className="lg:col-span-3 space-y-5">
          {/* Tarjeta de Nivel y XP */}
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-emerald-200 bg-emerald-50">
                  <EdulingoAvatar
                    avatarId={preferredAvatarId}
                    variant="portrait"
                    className="h-9 w-9"
                  />
                </div>
                <div>
                  <h2 className="text-sm font-black text-slate-900">
                    Nivel {studentLevel.level}
                  </h2>
                  <p className="text-[11px] font-bold text-slate-500">
                    {profile.displayName}
                  </p>
                </div>
              </div>
              <span className="text-xs font-extrabold text-amber-700">
                {studentLevel.currentLevelXp} / {studentLevel.nextLevelXp} XP
              </span>
            </div>

            <div className="mt-3 h-3 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-amber-400 transition-all duration-300"
                style={{ width: `${studentLevel.progressPercent}%` }}
              />
            </div>

            <div className="mt-4 grid grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-2xl bg-orange-50 p-3 border border-orange-100">
                <div className="flex items-center gap-1 font-black text-orange-600">
                  <Flame className="h-4 w-4 fill-orange-500" />
                  <span>{profile.currentStreak} días</span>
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-orange-800/80">
                  Racha actual
                </div>
              </div>

              <div className="rounded-2xl bg-amber-50 p-3 border border-amber-100">
                <div className="flex items-center gap-1 font-black text-amber-700">
                  <Zap className="h-4 w-4 fill-amber-400" />
                  <span>{profile.totalXp} XP</span>
                </div>
                <div className="mt-0.5 text-[11px] font-semibold text-amber-900/80">
                  Acumulado
                </div>
              </div>
            </div>

            {nextRecommended && (
              <Link
                href={`/lesson/${nextRecommended.id}`}
                className="btn-duo-primary mt-4 w-full text-sm"
              >
                <Sparkles className="mr-1.5 h-4 w-4" />
                <span>Jugar: {nextRecommended.title}</span>
              </Link>
            )}
          </div>

          {/* Bandeja de Repaso Espaciado (Leitner) */}
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-black text-slate-900">
                Práctica de Errores
              </h2>
              <span className="rounded-full bg-rose-100 px-2.5 py-0.5 text-xs font-extrabold text-rose-700">
                {pendingMistakesCount} pendientes
              </span>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-slate-600">
              Cada respuesta fallada se guarda en tu sistema Leitner. Repásalas
              para dominar el tema y recuperar corazones.
            </p>
            <Link
              href="/review"
              className="btn-duo-secondary mt-4 w-full text-xs"
            >
              <RotateCcw className="mr-1.5 h-4 w-4" />
              <span>Abrir centro de repaso</span>
            </Link>
          </div>

          {/* Control de Vidas / Modo Práctica */}
          <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Sistema de Vidas
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-black text-rose-600">
                <Heart className="h-4 w-4 fill-rose-500" />
                {practiceMode
                  ? "Infinitas"
                  : `${profile.hearts} / ${profile.maxHearts}`}
              </span>
            </div>

            <button
              type="button"
              onClick={() => togglePracticeMode()}
              className={`flex w-full items-center justify-center gap-2 rounded-2xl border-2 px-3 py-2.5 text-xs font-extrabold transition-all ${
                practiceMode
                  ? "border-sky-500 bg-sky-50 text-sky-800"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              <ShieldCheck className="h-4 w-4" />
              <span>
                {practiceMode
                  ? "Modo Práctica sin pérdida: ACTIVO"
                  : "Activar Modo Práctica (∞ vidas)"}
              </span>
            </button>

            {!practiceMode && profile.hearts < profile.maxHearts && (
              <button
                type="button"
                onClick={refillAllHearts}
                className="w-full rounded-xl bg-rose-50 py-2 text-xs font-extrabold text-rose-600 hover:bg-rose-100 transition-colors"
              >
                Recargar corazones al máximo
              </button>
            )}
          </div>
        </aside>
      </main>
    </div>
  );
}
