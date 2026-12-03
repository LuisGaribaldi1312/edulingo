import type { AcademicLevelSlug, UniversityCareerSlug } from "@/types/edulingo";

/**
 * Definición compacta de cada materia para generar sus 4 lecciones encadenadas
 * y 40 ejercicios distintos (10 por lección) con precisión pedagógica.
 */
export interface SubjectBlueprint {
  /** Índice global único 1..200 */
  code: number;
  /** Si coincide con una materia previa de seed.ts, conserva su UUID exacto */
  existingSubjectId?: string;
  existingUnitId?: string;
  levelSlug: AcademicLevelSlug;
  careerSlug?: UniversityCareerSlug;
  careerName?: string;
  slug: string;
  name: string;
  description: string;
  iconName: string;
  colorHex: string;
  /** 8 conceptos clave propios de la materia: [término, definición corta, aplicación/ejemplo] */
  concepts: readonly (readonly [string, string, string])[];
  /** 4 pasos ordenados de un procedimiento real de la materia */
  processSteps: readonly [string, string, string, string];
  /** 2 afirmaciones falsas frecuentes (errores comunes) con su explicación */
  misconceptions: readonly (readonly [string, string])[];
}

export function makeDeterministicUuid(
  groupHex: string,
  sequenceNumber: number
): string {
  const padded = String(sequenceNumber).padStart(12, "0");
  return `${groupHex}-0000-4000-8000-${padded}`;
}
