"use client";

import React from "react";
import { Atom, Compass, GraduationCap, Sparkles } from "lucide-react";
import type { AcademicLevel, AcademicLevelSlug } from "@/types/edulingo";

interface LevelSelectorProps {
  levels: readonly AcademicLevel[];
  activeSlug: AcademicLevelSlug;
  onSelect: (slug: AcademicLevelSlug) => void;
}

const LEVEL_THEMES: Record<
  AcademicLevelSlug,
  {
    activeClass: string;
    pillClass: string;
    Icon: React.ComponentType<{ className?: string }>;
  }
> = {
  primaria: {
    activeClass: "bg-emerald-500 border-emerald-700 text-white",
    pillClass: "bg-emerald-100 text-emerald-800",
    Icon: Sparkles,
  },
  secundaria: {
    activeClass: "bg-sky-500 border-sky-700 text-white",
    pillClass: "bg-sky-100 text-sky-800",
    Icon: Compass,
  },
  preparatoria: {
    activeClass: "bg-violet-500 border-violet-700 text-white",
    pillClass: "bg-violet-100 text-violet-800",
    Icon: Atom,
  },
  universidad: {
    activeClass: "bg-amber-500 border-amber-700 text-white",
    pillClass: "bg-amber-100 text-amber-900",
    Icon: GraduationCap,
  },
};

export function LevelSelector({
  levels,
  activeSlug,
  onSelect,
}: LevelSelectorProps) {
  const activeLevel =
    levels.find((l) => l.slug === activeSlug) ?? levels[0];
  const activeTheme = LEVEL_THEMES[activeSlug];

  return (
    <section className="w-full border-b border-slate-200 bg-white">
      <div className="w-full px-3 py-3.5 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
            1. Elige tu Nivel Académico
          </h1>
          {activeLevel && (
            <span
              className={`rounded-full px-3 py-1 text-xs font-extrabold ${activeTheme.pillClass}`}
            >
              Multiplicador XP: {activeLevel.xpMultiplier.toFixed(2)}x ·{" "}
              {activeLevel.ageRange}
            </span>
          )}
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 lg:grid-cols-4">
          {levels.map((lvl) => {
            const isSelected = lvl.slug === activeSlug;
            const cfg = LEVEL_THEMES[lvl.slug];
            const Icon = cfg.Icon;

            return (
              <button
                key={lvl.id}
                type="button"
                onClick={() => onSelect(lvl.slug)}
                className={`flex items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3 text-left transition-all active:translate-y-0.5 ${
                  isSelected
                    ? cfg.activeClass
                    : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-slate-100 text-slate-700"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <div className="truncate font-extrabold leading-tight">
                    {lvl.name}
                  </div>
                  <div
                    className={`truncate text-xs font-semibold ${
                      isSelected ? "text-white/85" : "text-slate-400"
                    }`}
                  >
                    {lvl.ageRange}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
