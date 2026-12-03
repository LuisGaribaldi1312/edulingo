/**
 * Contratos centrales de dominio para EDULINGO (Fase 1).
 * Tipado estricto (strict: true, sin uso de `any`) con separación explícita
 * entre `payload` (presentación del ejercicio) y `answerKey` (clave de evaluación).
 */

export type AcademicLevelSlug =
  | "primaria"
  | "secundaria"
  | "preparatoria"
  | "universidad";

export type UniversityCareerSlug =
  | "ingenieria-computacion"
  | "administracion-empresas";

export type ExerciseType =
  | "multiple_choice"
  | "fill_blank"
  | "true_false"
  | "ordering";

export type LessonStatus =
  | "locked"
  | "available"
  | "in_progress"
  | "completed";

export interface AcademicLevel {
  id: string;
  slug: AcademicLevelSlug;
  name: string;
  description: string;
  ageRange: string;
  xpMultiplier: number;
  accentColor: string;
  orderIndex: number;
}

export interface Subject {
  id: string;
  levelId: string;
  levelSlug: AcademicLevelSlug;
  /** Carrera universitaria (solo aplica cuando `levelSlug === 'universidad'`) */
  careerSlug?: UniversityCareerSlug;
  careerName?: string;
  slug: string;
  name: string;
  description: string;
  iconName: string;
  colorHex: string;
  orderIndex: number;
  isPublished: boolean;
}

export interface Unit {
  id: string;
  subjectId: string;
  title: string;
  description: string;
  orderIndex: number;
}

export interface Lesson {
  id: string;
  unitId: string;
  slug: string;
  title: string;
  objective: string;
  xpReward: number;
  estimatedMinutes: number;
  orderIndex: number;
  prerequisiteLessonId: string | null;
}

/**
 * Estructuras específicas de `payload` y `answerKey` para cada tipo de ejercicio.
 */
export interface MultipleChoiceOption {
  id: string;
  text: string;
}

export interface MultipleChoicePayload {
  options: MultipleChoiceOption[];
}

export interface MultipleChoiceAnswerKey {
  correctOptionId: string;
}

export interface FillBlankPayload {
  /** Oración o fórmula que incluye exactamente el marcador `{{blank}}` */
  sentenceTemplate: string;
  wordBank?: string[];
  placeholder?: string;
}

export interface FillBlankAnswerKey {
  acceptedValues: string[];
  caseSensitive?: boolean;
}

export interface TrueFalsePayload {
  statement: string;
}

export interface TrueFalseAnswerKey {
  isTrue: boolean;
}

export interface OrderingItem {
  id: string;
  text: string;
}

export interface OrderingPayload {
  /** Lista de pasos o conceptos entregados en orden mezclado para interactuar */
  items: OrderingItem[];
}

export interface OrderingAnswerKey {
  /** Secuencia exacta de IDs en el orden correcto */
  correctOrderIds: string[];
}

interface QuestionBase {
  id: string;
  lessonId: string;
  prompt: string;
  explanation: string;
  hint?: string;
  points: number;
  orderIndex: number;
}

export interface MultipleChoiceQuestion extends QuestionBase {
  exerciseType: "multiple_choice";
  payload: MultipleChoicePayload;
  answerKey: MultipleChoiceAnswerKey;
}

export interface FillBlankQuestion extends QuestionBase {
  exerciseType: "fill_blank";
  payload: FillBlankPayload;
  answerKey: FillBlankAnswerKey;
}

export interface TrueFalseQuestion extends QuestionBase {
  exerciseType: "true_false";
  payload: TrueFalsePayload;
  answerKey: TrueFalseAnswerKey;
}

export interface OrderingQuestion extends QuestionBase {
  exerciseType: "ordering";
  payload: OrderingPayload;
  answerKey: OrderingAnswerKey;
}

/**
 * Unión discriminada extensible por `exerciseType`.
 */
export type Question =
  | MultipleChoiceQuestion
  | FillBlankQuestion
  | TrueFalseQuestion
  | OrderingQuestion;

/**
 * Entidades de perfil de estudiante, progreso en ruta y repaso espaciado.
 */
export interface UserProfile {
  id: string;
  displayName: string;
  avatarUrl: string | null;
  activeLevelSlug: AcademicLevelSlug;
  totalXp: number;
  currentStreak: number;
  longestStreak: number;
  hearts: number;
  maxHearts: number;
  /** Fecha local en formato ISO `YYYY-MM-DD` de la última actividad completada */
  lastActivityDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserLessonProgress {
  id: string;
  userId: string;
  lessonId: string;
  status: LessonStatus;
  crowns: number;
  bestScorePercent: number;
  attemptsCount: number;
  completedAt: string | null;
  updatedAt: string;
}

export interface UserMistake {
  id: string;
  userId: string;
  questionId: string;
  lessonId: string;
  mistakeCount: number;
  /** Caja de dominio Leitner (1 = repaso inmediato, 5 = consolidado) */
  masteryBox: 1 | 2 | 3 | 4 | 5;
  nextReviewAt: string;
  lastMistakeAt: string;
  resolved: boolean;
}
