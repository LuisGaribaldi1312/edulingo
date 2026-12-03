import type { Level } from "@/types";

export const ACADEMIC_LEVELS: Level[] = [
  {
    id: "primaria",
    slug: "primaria",
    name: "Primaria",
    shortLabel: "6–12 años",
    ageOrStageRange: "1.º a 6.º grado",
    pedagogicalFocus:
      "Lenguaje visual claro, analogías cotidianas, ejercicios directos y refuerzo positivo constante.",
    xpMultiplier: 1.0,
    defaultMaxHearts: 5,
    recommendedTimerSeconds: null,
    theme: {
      accentHex: "#10b981",
      badgeBgClass: "bg-emerald-100",
      badgeTextClass: "text-emerald-800",
      ringClass: "ring-emerald-500",
      iconName: "Sparkles",
    },
    orderIndex: 1,
  },
  {
    id: "secundaria",
    slug: "secundaria",
    name: "Secundaria",
    shortLabel: "12–15 años",
    ageOrStageRange: "7.º a 9.º grado",
    pedagogicalFocus:
      "Conceptos intermedios, razonamiento paso a paso, pre-álgebra y retos cronometrados opcionales.",
    xpMultiplier: 1.25,
    defaultMaxHearts: 5,
    recommendedTimerSeconds: 120,
    theme: {
      accentHex: "#0ea5e9",
      badgeBgClass: "bg-sky-100",
      badgeTextClass: "text-sky-800",
      ringClass: "ring-sky-500",
      iconName: "Compass",
    },
    orderIndex: 2,
  },
  {
    id: "preparatoria",
    slug: "preparatoria",
    name: "Preparatoria",
    shortLabel: "15–18 años",
    ageOrStageRange: "Bachillerato / Pre-universitario",
    pedagogicalFocus:
      "Álgebra simbólica, física, química, análisis crítico de textos y entrenamiento tipo examen.",
    xpMultiplier: 1.5,
    defaultMaxHearts: 5,
    recommendedTimerSeconds: 90,
    theme: {
      accentHex: "#8b5cf6",
      badgeBgClass: "bg-violet-100",
      badgeTextClass: "text-violet-800",
      ringClass: "ring-violet-500",
      iconName: "Atom",
    },
    orderIndex: 3,
  },
  {
    id: "universidad",
    slug: "universidad",
    name: "Universidad",
    shortLabel: "Superior",
    ageOrStageRange: "Licenciatura / Ingeniería",
    pedagogicalFocus:
      "Casos aplicados reales, rigor técnico, algoritmia, finanzas y consolidación por repaso espaciado.",
    xpMultiplier: 2.0,
    defaultMaxHearts: 5,
    recommendedTimerSeconds: 180,
    theme: {
      accentHex: "#f59e0b",
      badgeBgClass: "bg-amber-100",
      badgeTextClass: "text-amber-900",
      ringClass: "ring-amber-500",
      iconName: "GraduationCap",
    },
    orderIndex: 4,
  },
];
