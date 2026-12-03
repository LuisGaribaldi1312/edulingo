import type {
  AcademicLevelId,
  LessonStatus,
  MasteryCrownLevel,
  QuestionType,
} from "./curriculum";

export type SessionMode = "estandar" | "practica_sin_vidas" | "repaso_errores";

/**
 * Perfil de gamificación y estado global del estudiante.
 */
export interface StudentProfile {
  userId: string;
  displayName: string;
  email?: string;
  avatarId: string;
  preferredLevelId: AcademicLevelId;
  activeSubjectId: string | null;
  totalXp: number;
  /** Nivel global calculado a partir del XP acumulado */
  playerLevel: number;
  currentStreakDays: number;
  longestStreakDays: number;
  /** Fecha YYYY-MM-DD (zona local del alumno) de su última lección completada */
  lastActivityDate: string | null;
  streakFreezeCount: number;
  hearts: number;
  maxHearts: number;
  /** Preferencia opcional de practicar sin perder corazones */
  practiceModeDefault: boolean;
  heartsUpdatedAt: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * Avance de un estudiante sobre una lección específica.
 */
export interface LessonProgressRecord {
  userId: string;
  lessonId: string;
  status: LessonStatus;
  crowns: MasteryCrownLevel;
  completedCount: number;
  bestAccuracyPercent: number;
  xpEarnedTotal: number;
  lastPracticedAt: string | null;
}

/**
 * Elemento en la bandeja de Repaso Espaciado / Práctica de Errores
 * basado en cajas Leitner (1 = repaso inmediato, 5 = dominado a largo plazo).
 */
export interface MistakeReviewItem {
  id: string;
  userId: string;
  questionId: string;
  lessonId: string;
  subjectId: string;
  levelId: AcademicLevelId;
  questionType: QuestionType;
  leitnerBox: 1 | 2 | 3 | 4 | 5;
  mistakeCount: number;
  consecutiveCorrectCount: number;
  lastFailedAt: string;
  nextReviewAt: string;
  resolved: boolean;
}

/**
 * Métricas agregadas de progreso por cada nivel académico para la vista de Perfil.
 */
export interface LevelProgressSummary {
  levelId: AcademicLevelId;
  levelName: string;
  totalLessons: number;
  completedLessons: number;
  completionPercent: number;
  startedSubjectsCount: number;
  totalCrownsEarned: number;
}

/**
 * Agregado completo de progreso del usuario (`UserProgress`) consumido
 * tanto por almacenamiento local (invitado) como por repositorios Supabase.
 */
export interface UserProgress {
  profile: StudentProfile;
  lessonProgressById: Record<string, LessonProgressRecord>;
  mistakeQueue: MistakeReviewItem[];
  dailyXpHistory: Record<string, number>;
}

/**
 * Resultado devuelto al evaluar una respuesta individual en el motor de lecciones.
 */
export interface QuestionEvaluationResult {
  questionId: string;
  isCorrect: boolean;
  pointsAwarded: number;
  heartsDelta: 0 | -1;
  correctAnswerDisplay: string;
  explanation: string;
  /** Retroalimentación contextual adicional (p. ej. distractor o justificación) */
  pedagogicalNote?: string;
}

/**
 * Resumen final al concluir una sesión de micro-lección.
 */
export interface LessonCompletionSummary {
  lessonId: string;
  mode: SessionMode;
  totalQuestions: number;
  correctAnswers: number;
  accuracyPercent: number;
  baseXp: number;
  accuracyBonusXp: number;
  streakBonusXp: number;
  levelMultiplierApplied: number;
  totalXpAwarded: number;
  previousCrowns: MasteryCrownLevel;
  newCrowns: MasteryCrownLevel;
  streakUpdated: {
    previousStreak: number;
    newStreak: number;
    streakIncrementedToday: boolean;
  };
  unlockedLessonIds: string[];
  mistakesRecordedIds: string[];
}
