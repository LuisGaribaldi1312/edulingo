import type { UserProfile } from "@/types/edulingo";

export interface CalculateLessonXpParams {
  baseXp: number;
  accuracyPercent: number;
  currentStreak: number;
  isFirstCompletion: boolean;
}

export interface LessonXpBreakdown {
  baseXp: number;
  accuracyBonusXp: number;
  streakBonusXp: number;
  replayMultiplier: number;
  totalXp: number;
}

export interface UpdateStreakParams {
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string | null;
  activityDate: string;
}

export interface StreakUpdateResult {
  currentStreak: number;
  longestStreak: number;
  lastActivityDate: string;
  wasIncremented: boolean;
  wasReset: boolean;
}

export interface StudentLevelInfo {
  level: number;
  currentLevelXp: number;
  nextLevelXp: number;
  progressPercent: number;
}

const MAX_STREAK_BONUS_XP = 5;
const STREAK_DAYS_PER_BONUS_POINT = 3;
const REPLAY_XP_FACTOR = 0.4;
const MIN_REPLAY_XP = 5;
const MS_PER_UTC_DAY = 86_400_000;
const ISO_DATE_REGEX = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * Calcula el desglose detallado de XP de una lección aplicando:
 * - Bono por precisión: +5 XP (100%), +3 XP (90-99%), +1 XP (80-89%), 0 XP (<80%).
 * - Bono por racha activa: +1 XP cada 3 días de racha, acotado a un tope de +5 XP.
 * - Factor de reintento: 100% en primera finalización y 40% (mínimo 5 XP) en repasos.
 */
export function calculateLessonXpBreakdown(
  params: CalculateLessonXpParams
): LessonXpBreakdown {
  const safeBase = Math.max(0, Math.round(params.baseXp));
  const safeAccuracy = Math.min(100, Math.max(0, params.accuracyPercent));
  const safeStreak = Math.max(0, Math.floor(params.currentStreak));

  if (safeBase === 0) {
    return {
      baseXp: 0,
      accuracyBonusXp: 0,
      streakBonusXp: 0,
      replayMultiplier: params.isFirstCompletion ? 1 : REPLAY_XP_FACTOR,
      totalXp: 0,
    };
  }

  let accuracyBonusXp = 0;
  if (safeAccuracy === 100) {
    accuracyBonusXp = 5;
  } else if (safeAccuracy >= 90) {
    accuracyBonusXp = 3;
  } else if (safeAccuracy >= 80) {
    accuracyBonusXp = 1;
  }

  const streakBonusXp = Math.min(
    MAX_STREAK_BONUS_XP,
    Math.floor(safeStreak / STREAK_DAYS_PER_BONUS_POINT)
  );

  const rawSubtotal = safeBase + accuracyBonusXp + streakBonusXp;

  if (params.isFirstCompletion) {
    return {
      baseXp: safeBase,
      accuracyBonusXp,
      streakBonusXp,
      replayMultiplier: 1,
      totalXp: rawSubtotal,
    };
  }

  const scaledReplayXp = Math.max(
    MIN_REPLAY_XP,
    Math.round(rawSubtotal * REPLAY_XP_FACTOR)
  );

  return {
    baseXp: safeBase,
    accuracyBonusXp,
    streakBonusXp,
    replayMultiplier: REPLAY_XP_FACTOR,
    totalXp: scaledReplayXp,
  };
}

/**
 * Devuelve el XP entero total otorgado al concluir una micro-lección.
 */
export function calculateLessonXp(params: CalculateLessonXpParams): number {
  return calculateLessonXpBreakdown(params).totalXp;
}

/**
 * Convierte una fecha `YYYY-MM-DD` en milisegundos UTC exactos a medianoche,
 * evitando distorsiones por horario de verano (DST) o huso horario local.
 */
function parseIsoDateToUtcMs(isoDate: string): number | null {
  const match = ISO_DATE_REGEX.exec(isoDate.trim());
  if (!match) {
    return null;
  }

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  if (month < 1 || month > 12 || day < 1 || day > 31) {
    return null;
  }

  const utcMs = Date.UTC(year, month - 1, day);
  const checkDate = new Date(utcMs);

  if (
    checkDate.getUTCFullYear() !== year ||
    checkDate.getUTCMonth() !== month - 1 ||
    checkDate.getUTCDate() !== day
  ) {
    return null;
  }

  return utcMs;
}

/**
 * Actualiza de forma determinista la racha diaria del estudiante comparando
 * fechas calendario ISO `YYYY-MM-DD`.
 */
export function updateStreak(params: UpdateStreakParams): StreakUpdateResult {
  const safeCurrent = Math.max(0, Math.floor(params.currentStreak));
  const safeLongest = Math.max(safeCurrent, Math.floor(params.longestStreak));
  const normalizedActivityDate = params.activityDate.trim();
  const currentUtcMs = parseIsoDateToUtcMs(normalizedActivityDate);

  if (currentUtcMs === null) {
    return {
      currentStreak: safeCurrent,
      longestStreak: safeLongest,
      lastActivityDate: params.lastActivityDate ?? normalizedActivityDate,
      wasIncremented: false,
      wasReset: false,
    };
  }

  if (params.lastActivityDate === null) {
    const initialStreak = 1;
    return {
      currentStreak: initialStreak,
      longestStreak: Math.max(safeLongest, initialStreak),
      lastActivityDate: normalizedActivityDate,
      wasIncremented: true,
      wasReset: false,
    };
  }

  const normalizedLastDate = params.lastActivityDate.trim();
  if (normalizedLastDate === normalizedActivityDate) {
    const ensuredStreak = Math.max(1, safeCurrent);
    return {
      currentStreak: ensuredStreak,
      longestStreak: Math.max(safeLongest, ensuredStreak),
      lastActivityDate: normalizedActivityDate,
      wasIncremented: false,
      wasReset: false,
    };
  }

  const lastUtcMs = parseIsoDateToUtcMs(normalizedLastDate);
  if (lastUtcMs === null) {
    return {
      currentStreak: 1,
      longestStreak: Math.max(safeLongest, 1),
      lastActivityDate: normalizedActivityDate,
      wasIncremented: true,
      wasReset: true,
    };
  }

  const dayDiff = Math.round((currentUtcMs - lastUtcMs) / MS_PER_UTC_DAY);

  // Registro con fecha anterior a la última actividad conocida: no degrada estado
  if (dayDiff < 0) {
    return {
      currentStreak: safeCurrent,
      longestStreak: safeLongest,
      lastActivityDate: normalizedLastDate,
      wasIncremented: false,
      wasReset: false,
    };
  }

  if (dayDiff === 1) {
    const nextStreak = safeCurrent + 1;
    return {
      currentStreak: nextStreak,
      longestStreak: Math.max(safeLongest, nextStreak),
      lastActivityDate: normalizedActivityDate,
      wasIncremented: true,
      wasReset: false,
    };
  }

  // Pasaron 2 o más días sin actividad: reinicia la racha activa a 1
  return {
    currentStreak: 1,
    longestStreak: Math.max(safeLongest, 1),
    lastActivityDate: normalizedActivityDate,
    wasIncremented: false,
    wasReset: true,
  };
}

/**
 * Descuenta 1 corazón de forma inmutable asegurando que `hearts` nunca baje de 0
 * ni supere `maxHearts`.
 */
export function consumeHeart(profile: UserProfile): UserProfile {
  const safeMax = Math.max(1, Math.floor(profile.maxHearts));
  const boundedCurrent = Math.min(safeMax, Math.max(0, Math.floor(profile.hearts)));
  const nextHearts = Math.max(0, boundedCurrent - 1);

  return {
    ...profile,
    hearts: nextHearts,
    maxHearts: safeMax,
  };
}

/**
 * Determina si el alumno puede iniciar una lección:
 * - En `practiceMode = true`: siempre permitido aunque `hearts === 0`.
 * - En modo estándar (`practiceMode = false`): requiere al menos 1 corazón disponible.
 */
export function canStartLesson(
  profile: UserProfile,
  practiceMode = false
): boolean {
  if (practiceMode) {
    return true;
  }
  return Math.floor(profile.hearts) > 0;
}

/**
 * Curva progresiva de nivel del estudiante:
 * Para subir del nivel `L` al `L + 1` se requieren `100 + (L - 1) * 50` XP.
 * - Nivel 1 -> 2: 100 XP (acumulado 0..99)
 * - Nivel 2 -> 3: 150 XP (acumulado 100..249)
 * - Nivel 3 -> 4: 200 XP (acumulado 250..449)
 */
export function calculateStudentLevel(totalXp: number): StudentLevelInfo {
  let remainingXp = Math.max(0, Math.floor(totalXp));
  let level = 1;
  let xpRequiredForNext = 100;

  while (remainingXp >= xpRequiredForNext) {
    remainingXp -= xpRequiredForNext;
    level += 1;
    xpRequiredForNext = 100 + (level - 1) * 50;
  }

  const progressPercent = Math.min(
    100,
    Math.max(0, Math.round((remainingXp / xpRequiredForNext) * 100))
  );

  return {
    level,
    currentLevelXp: remainingXp,
    nextLevelXp: xpRequiredForNext,
    progressPercent,
  };
}
