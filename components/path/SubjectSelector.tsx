"use client";

import React, { useMemo, useState } from "react";
import {
  Atom,
  BarChart3,
  BookOpen,
  BookText,
  Briefcase,
  Calculator,
  Code2,
  Compass,
  Cpu,
  Database,
  Dna,
  FlaskConical,
  Globe,
  Languages,
  Leaf,
  Lock,
  PenTool,
  PieChart,
  Search,
  Sigma,
  TrendingUp,
} from "lucide-react";
import { resolveSubjectsWithLockStatus } from "@/lib/progression";
import type {
  AcademicLevel,
  Lesson,
  Subject,
  Unit,
  UniversityCareerSlug,
  UserLessonProgress,
} from "@/types/edulingo";

interface SubjectSelectorProps {
  level: AcademicLevel;
  subjects: readonly Subject[];
  units: readonly Unit[];
  lessons: readonly Lesson[];
  progressList: readonly UserLessonProgress[];
  activeSubjectId: string;
  activeCareer?: UniversityCareerSlug;
  onSelectCareer?: (career: UniversityCareerSlug) => void;
  onSelectSubject: (subjectId: string) => void;
}

function renderSubjectIcon(iconName: string) {
  const cls = "h-5 w-5";
  switch (iconName) {
    case "PieChart":
      return <PieChart className={cls} />;
    case "Leaf":
      return <Leaf className={cls} />;
    case "Calculator":
      return <Calculator className={cls} />;
    case "Globe":
      return <Globe className={cls} />;
    case "Atom":
      return <Atom className={cls} />;
    case "PenTool":
      return <PenTool className={cls} />;
    case "Code2":
      return <Code2 className={cls} />;
    case "TrendingUp":
      return <TrendingUp className={cls} />;
    case "BookText":
      return <BookText className={cls} />;
    case "Compass":
      return <Compass className={cls} />;
    case "Dna":
      return <Dna className={cls} />;
    case "Languages":
      return <Languages className={cls} />;
    case "FlaskConical":
      return <FlaskConical className={cls} />;
    case "Sigma":
      return <Sigma className={cls} />;
    case "Database":
      return <Database className={cls} />;
    case "BarChart3":
      return <BarChart3 className={cls} />;
    default:
      return <BookOpen className={cls} />;
  }
}

export function SubjectSelector({
  level,
  subjects,
  units,
  lessons,
  progressList,
  activeSubjectId,
  activeCareer,
  onSelectCareer,
  onSelectSubject,
}: SubjectSelectorProps) {
  const [searchQuery, setSearchQuery] = useState<string>("");

  const subjectStatusMap = useMemo(() => {
    const statuses = resolveSubjectsWithLockStatus(
      subjects,
      units,
      lessons,
      progressList
    );
    return new Map(statuses.map((st) => [st.subjectId, st]));
  }, [subjects, units, lessons, progressList]);

  const filteredSubjects = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return subjects;
    return subjects.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }, [subjects, searchQuery]);

  return (
    <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
          2. Materias de {level.name}
        </h2>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-extrabold text-slate-700">
          {filteredSubjects.length} / {subjects.length} materias
        </span>
      </div>

      {/* Selector de Carrera Universitaria */}
      {level.slug === "universidad" && onSelectCareer && activeCareer && (
        <div className="mb-4 space-y-2">
          <div className="text-[11px] font-extrabold uppercase tracking-wider text-amber-700">
            Elige tu Carrera Universitaria
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1">
            <button
              type="button"
              onClick={() => {
                onSelectCareer("ingenieria-computacion");
                setSearchQuery("");
              }}
              className={`flex items-center gap-2.5 rounded-2xl border-2 border-b-4 px-3.5 py-2.5 text-left transition-all ${
                activeCareer === "ingenieria-computacion"
                  ? "border-amber-600 bg-amber-50 text-amber-950"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Cpu className="h-5 w-5 shrink-0 text-amber-600" />
              <div className="min-w-0">
                <div className="text-xs font-black leading-tight">
                  Ingeniería en Computación
                </div>
                <div className="text-[11px] font-semibold text-slate-500">
                  40 materias · 1,600 ejercicios
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                onSelectCareer("administracion-empresas");
                setSearchQuery("");
              }}
              className={`flex items-center gap-2.5 rounded-2xl border-2 border-b-4 px-3.5 py-2.5 text-left transition-all ${
                activeCareer === "administracion-empresas"
                  ? "border-amber-600 bg-amber-50 text-amber-950"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              <Briefcase className="h-5 w-5 shrink-0 text-amber-600" />
              <div className="min-w-0">
                <div className="text-xs font-black leading-tight">
                  Lic. en Administración de Empresas
                </div>
                <div className="text-[11px] font-semibold text-slate-500">
                  40 materias · 1,600 ejercicios
                </div>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Buscador instantáneo de materias */}
      <div className="relative mb-3">
        <Search className="pointer-events-none absolute left-3.5 top-3 h-4 w-4 text-slate-400" />
        <input
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`Buscar entre ${subjects.length} materias...`}
          className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 py-2 pl-10 pr-3 text-xs font-bold text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:bg-white focus:outline-none"
        />
      </div>

      <div className="max-h-[540px] space-y-2.5 overflow-y-auto pr-1">
        {filteredSubjects.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-200 py-8 text-center text-xs font-bold text-slate-400">
            No encontramos materias que coincidan con «{searchQuery}».
          </div>
        ) : (
          filteredSubjects.map((subject) => {
            const status = subjectStatusMap.get(subject.id);
            const isUnlocked = status?.isUnlocked ?? true;
            const isCompleted = status?.isCompleted ?? false;
            const completion = status?.completionPercent ?? 0;
            const totalStars = status?.totalStars ?? 0;
            const maxStars = status?.maxStars ?? 0;
            const isSelected = isUnlocked && subject.id === activeSubjectId;

            return (
              <button
                key={subject.id}
                type="button"
                disabled={!isUnlocked}
                onClick={() => {
                  if (isUnlocked) onSelectSubject(subject.id);
                }}
                title={
                  isUnlocked
                    ? subject.name
                    : `Completa "${status?.previousSubjectName ?? "la materia anterior"}" al 100% (≥70% por lección) para desbloquear`
                }
                className={`w-full rounded-2xl border-2 p-3.5 text-left transition-all ${
                  !isUnlocked
                    ? "border-slate-200 bg-slate-100/80 opacity-70 cursor-not-allowed"
                    : isSelected
                    ? "border-slate-800 border-b-4 bg-slate-50 shadow-sm"
                    : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white shadow-sm ${
                      !isUnlocked ? "grayscale opacity-60" : ""
                    }`}
                    style={{ backgroundColor: subject.colorHex }}
                  >
                    {!isUnlocked ? (
                      <Lock className="h-5 w-5" />
                    ) : (
                      renderSubjectIcon(subject.iconName)
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-xs sm:text-sm font-extrabold leading-snug text-slate-900">
                        {subject.orderIndex}. {subject.name}
                      </h3>
                      {!isUnlocked ? (
                        <span className="shrink-0 inline-flex items-center gap-1 rounded-lg bg-slate-200 px-2 py-0.5 text-[10px] font-extrabold text-slate-600">
                          <Lock className="h-3 w-3" />
                          <span>Bloqueada</span>
                        </span>
                      ) : isCompleted ? (
                        <span className="shrink-0 rounded-lg bg-emerald-100 px-2 py-0.5 text-[11px] font-extrabold text-emerald-800">
                          ✓ 100%
                        </span>
                      ) : (
                        <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-slate-700">
                          {completion}%
                        </span>
                      )}
                    </div>
                    <p className="mt-1 line-clamp-2 text-[11px] text-slate-600">
                      {!isUnlocked && status?.previousSubjectName
                        ? `Completa "${status.previousSubjectName}" (≥70% por lección) para desbloquear.`
                        : subject.description}
                    </p>

                    <div className="mt-2 flex items-center justify-between gap-2">
                      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full transition-all duration-300"
                          style={{
                            width: `${completion}%`,
                            backgroundColor: subject.colorHex,
                          }}
                        />
                      </div>
                      <span className="text-[10px] font-extrabold text-amber-600">
                        ★ {totalStars}/{maxStars}
                      </span>
                      <span className="text-[10px] font-extrabold text-slate-400">
                        40 ejercicios
                      </span>
                    </div>
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>
    </div>
  );
}
