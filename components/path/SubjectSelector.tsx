"use client";

import React from "react";
import {
  Atom,
  BarChart3,
  BookOpen,
  BookText,
  Calculator,
  Code2,
  Compass,
  Database,
  Dna,
  FlaskConical,
  Globe,
  Languages,
  Leaf,
  PenTool,
  PieChart,
  Sigma,
  TrendingUp,
} from "lucide-react";
import {
  calculateSubjectCompletionPercent,
  resolveLessonsWithStatus,
} from "@/lib/progression";
import type {
  AcademicLevel,
  Lesson,
  Subject,
  Unit,
  UserLessonProgress,
} from "@/types/edulingo";

interface SubjectSelectorProps {
  level: AcademicLevel;
  subjects: readonly Subject[];
  units: readonly Unit[];
  lessons: readonly Lesson[];
  progressList: readonly UserLessonProgress[];
  activeSubjectId: string;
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
  onSelectSubject,
}: SubjectSelectorProps) {
  return (
    <div className="rounded-3xl border-2 border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
          2. Materias de {level.name}
        </h2>
        <span className="text-xs font-bold text-slate-500">
          {subjects.length} materias
        </span>
      </div>

      <p className="mb-4 rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs leading-relaxed text-slate-600">
        {level.description}
      </p>

      <div className="space-y-3">
        {subjects.map((subject) => {
          const isSelected = subject.id === activeSubjectId;
          const unitIds = new Set(
            units
              .filter((u) => u.subjectId === subject.id)
              .map((u) => u.id)
          );
          const subjectLessons = lessons.filter((l) => unitIds.has(l.unitId));
          const resolved = resolveLessonsWithStatus(
            subjectLessons,
            progressList
          );
          const completion = calculateSubjectCompletionPercent(resolved);

          return (
            <button
              key={subject.id}
              type="button"
              onClick={() => onSelectSubject(subject.id)}
              className={`w-full rounded-2xl border-2 p-4 text-left transition-all ${
                isSelected
                  ? "border-slate-800 border-b-4 bg-slate-50 shadow-sm"
                  : "border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/70"
              }`}
            >
              <div className="flex items-start gap-3">
                <div
                  className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl text-white shadow-sm"
                  style={{ backgroundColor: subject.colorHex }}
                >
                  {renderSubjectIcon(subject.iconName)}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-extrabold leading-snug text-slate-900">
                      {subject.name}
                    </h3>
                    <span className="shrink-0 rounded-lg bg-slate-100 px-2 py-0.5 text-[11px] font-extrabold text-slate-700">
                      {completion}%
                    </span>
                  </div>
                  <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                    {subject.description}
                  </p>

                  {/* Barra de avance de la materia */}
                  <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full transition-all duration-300"
                      style={{
                        width: `${completion}%`,
                        backgroundColor: subject.colorHex,
                      }}
                    />
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
