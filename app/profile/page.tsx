"use client";

import React, { useMemo } from "react";
import {
  Award,
  Crown,
  Flame,
  GraduationCap,
  Heart,
  RefreshCw,
  Trash2,
  Zap,
} from "lucide-react";
import {
  AVATAR_LIST,
  EdulingoAvatar,
  usePreferredAvatar,
} from "@/components/brand/EdulingoAvatar";
import { GamificationHud } from "@/components/ui/GamificationHud";
import {
  SEED_LESSONS,
  SEED_LEVELS,
  SEED_SUBJECTS,
  SEED_UNITS,
} from "@/data/seed";
import {
  calculateSubjectCompletionPercent,
  resolveLessonsWithStatus,
} from "@/lib/progression";
import { useEdulingo } from "@/lib/store/edulingo-store";

export default function ProfilePage() {
  const {
    profile,
    studentLevel,
    progressList,
    mistakes,
    refillAllHearts,
    resetDemoProgress,
  } = useEdulingo();
  const { avatarId, setAvatarId } = usePreferredAvatar();

  const totalCrowns = useMemo(
    () => progressList.reduce((acc, p) => acc + p.crowns, 0),
    [progressList]
  );

  const completedLessonsTotal = useMemo(
    () => progressList.filter((p) => p.status === "completed").length,
    [progressList]
  );

  const levelSummaries = useMemo(() => {
    return SEED_LEVELS.map((level) => {
      const subjects = SEED_SUBJECTS.filter((s) => s.levelSlug === level.slug);
      const subjectIds = new Set(subjects.map((s) => s.id));
      const units = SEED_UNITS.filter((u) => subjectIds.has(u.subjectId));
      const unitIds = new Set(units.map((u) => u.id));
      const lessons = SEED_LESSONS.filter((l) => unitIds.has(l.unitId));

      const resolved = resolveLessonsWithStatus(lessons, progressList);
      const percent = calculateSubjectCompletionPercent(resolved);
      const completedCount = resolved.filter(
        (l) => l.status === "completed"
      ).length;

      return {
        level,
        subjectsCount: subjects.length,
        totalLessons: lessons.length,
        completedCount,
        percent,
      };
    });
  }, [progressList]);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <GamificationHud />

      <main className="w-full flex-1 space-y-6 px-3 py-6 pb-24 sm:px-6 lg:px-8 md:pb-8">
        {/* Cabecera del Estudiante */}
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-100 border-2 border-emerald-200 border-b-4 border-b-emerald-400">
                <EdulingoAvatar
                  avatarId={avatarId}
                  variant="bust"
                  className="h-20 w-20"
                />
              </div>
              <div>
                <h1 className="text-2xl font-black text-slate-900">
                  {profile.displayName}
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-slate-500">
                  Nivel global {studentLevel.level} · Faltan{" "}
                  {studentLevel.nextLevelXp - studentLevel.currentLevelXp} XP
                  para subir al Nivel {studentLevel.level + 1}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={refillAllHearts}
                className="btn-duo-secondary text-xs"
              >
                <RefreshCw className="mr-1.5 h-3.5 w-3.5 text-rose-500" />
                <span>Recargar vidas ({profile.hearts}/5)</span>
              </button>
              <button
                type="button"
                onClick={resetDemoProgress}
                className="inline-flex items-center rounded-2xl border-2 border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-extrabold text-rose-700 hover:bg-rose-100"
              >
                <Trash2 className="mr-1.5 h-3.5 w-3.5" />
                <span>Reiniciar progreso</span>
              </button>
            </div>
          </div>

          {/* Barra de nivel */}
          <div className="mt-6">
            <div className="mb-1.5 flex justify-between text-xs font-extrabold text-slate-500">
              <span>Progreso hacia Nivel {studentLevel.level + 1}</span>
              <span>{studentLevel.progressPercent}%</span>
            </div>
            <div className="h-3.5 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-emerald-500 transition-all duration-300"
                style={{ width: `${studentLevel.progressPercent}%` }}
              />
            </div>
          </div>

          {/* Tarjetas KPI */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-2xl border-2 border-slate-100 bg-amber-50/70 p-4">
              <Zap className="h-5 w-5 text-amber-500" />
              <div className="mt-2 text-xl font-black text-slate-900">
                {profile.totalXp}
              </div>
              <div className="text-xs font-bold text-slate-500">XP Total</div>
            </div>

            <div className="rounded-2xl border-2 border-slate-100 bg-orange-50/70 p-4">
              <Flame className="h-5 w-5 text-orange-500" />
              <div className="mt-2 text-xl font-black text-slate-900">
                {profile.currentStreak} días
              </div>
              <div className="text-xs font-bold text-slate-500">
                Récord: {profile.longestStreak} d
              </div>
            </div>

            <div className="rounded-2xl border-2 border-slate-100 bg-yellow-50/70 p-4">
              <Crown className="h-5 w-5 text-amber-600" />
              <div className="mt-2 text-xl font-black text-slate-900">
                {totalCrowns}
              </div>
              <div className="text-xs font-bold text-slate-500">
                Coronas ({completedLessonsTotal} lecciones)
              </div>
            </div>

            <div className="rounded-2xl border-2 border-slate-100 bg-rose-50/70 p-4">
              <Heart className="h-5 w-5 text-rose-500" />
              <div className="mt-2 text-xl font-black text-slate-900">
                {mistakes.filter((m) => m.resolved).length} / {mistakes.length}
              </div>
              <div className="text-xs font-bold text-slate-500">
                Errores dominados
              </div>
            </div>
          </div>
        </section>

        {/* Selector de Avatar de Estudio */}
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <h2 className="text-lg font-black text-slate-900">
              Tu Avatar de Estudio
            </h2>
            <p className="text-xs font-semibold text-slate-500">
              Elige el personaje que te representa en tu perfil y barra de navegación
            </p>
          </div>
          <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {AVATAR_LIST.map((item) => {
              const selected = item.id === avatarId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setAvatarId(item.id)}
                  className={`flex flex-col items-center rounded-2xl border-2 p-3 text-center transition-all ${
                    selected
                      ? "border-emerald-500 bg-emerald-50/70 ring-2 ring-emerald-200"
                      : "border-slate-200 bg-slate-50/60 hover:border-slate-300 hover:bg-white"
                  }`}
                >
                  <EdulingoAvatar
                    avatarId={item.id}
                    variant="bust"
                    className="h-20 w-20 sm:h-24 sm:w-24"
                  />
                  <span className="mt-1.5 text-sm font-black text-slate-900">
                    {item.name}
                  </span>
                  <span className="text-[11px] font-bold text-slate-500">
                    {item.role}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Avance desglosado por Nivel Académico */}
        <section className="rounded-3xl border-2 border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Award className="h-5 w-5 text-emerald-600" />
            <h2 className="text-lg font-black text-slate-900">
              Avance por Nivel Educativo
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {levelSummaries.map(
              ({
                level,
                subjectsCount,
                totalLessons,
                completedCount,
                percent,
              }) => (
                <div
                  key={level.id}
                  className="rounded-2xl border-2 border-slate-200 p-4 space-y-3"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-black text-slate-900">
                        {level.name}
                      </h3>
                      <p className="text-xs font-semibold text-slate-500">
                        {subjectsCount} materias · {completedCount}/
                        {totalLessons} micro-lecciones
                      </p>
                    </div>
                    <span
                      className="rounded-xl px-3 py-1 text-xs font-black text-white"
                      style={{ backgroundColor: level.accentColor }}
                    >
                      {percent}%
                    </span>
                  </div>

                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${percent}%`,
                        backgroundColor: level.accentColor,
                      }}
                    />
                  </div>
                </div>
              )
            )}
          </div>
        </section>
      </main>
    </div>
  );
}
