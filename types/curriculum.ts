/**
 * Dominio curricular central de EDULINGO.
 * Diseñado con uniones discriminadas para soportar nuevos tipos de ejercicios
 * y nuevas materias sin acoplar ni reescribir la capa de interfaz (UI).
 */

export type AcademicLevelId =
  | "primaria"
  | "secundaria"
  | "preparatoria"
  | "universidad";

export type LessonStatus =
  | "bloqueada"
  | "disponible"
  | "en_progreso"
  | "completada";

export type MasteryCrownLevel = 0 | 1 | 2 | 3;

export type QuestionType =
  | "multiple_choice"
  | "fill_blank"
  | "true_false"
  | "ordering";

export type DifficultyTier = "basico" | "intermedio" | "avanzado" | "examen";

/**
 * Configuración pedagógica y visual de cada nivel educativo.
 */
export interface Level {
  id: AcademicLevelId;
  slug: AcademicLevelId;
  name: string;
  shortLabel: string;
  ageOrStageRange: string;
  pedagogicalFocus: string;
  /** Multiplicador base de XP acorde a la exigencia cognitiva del nivel */
  xpMultiplier: number;
  /** Vidas iniciales por sesión estándar (si no está activo el modo práctica) */
  defaultMaxHearts: number;
  /** Tiempo sugerido en segundos para retos cronometrados (null si no aplica) */
  recommendedTimerSeconds: number | null;
  /** Tokens semánticos de diseño para diferenciación visual mobile-first */
  theme: {
    accentHex: string;
    badgeBgClass: string;
    badgeTextClass: string;
    ringClass: string;
    iconName: string;
  };
  orderIndex: number;
}

export interface Subject {
  id: string;
  levelId: AcademicLevelId;
  slug: string;
  name: string;
  description: string;
  category:
    | "matematicas"
    | "ciencias"
    | "humanidades"
    | "lenguaje"
    | "tecnologia"
    | "negocios";
  iconName: string;
  accentColor: string;
  estimatedHours: number;
  orderIndex: number;
  isPublished: boolean;
}

export interface Unit {
  id: string;
  subjectId: string;
  title: string;
  subtitle: string;
  learningObjective: string;
  orderIndex: number;
}

export interface Lesson {
  id: string;
  unitId: string;
  slug: string;
  title: string;
  summary: string;
  orderIndex: number;
  /** IDs de lecciones que deben estar completadas para desbloquear esta nodo */
  prerequisiteLessonIds: string[];
  baseXpReward: number;
  estimatedMinutes: number;
  /** Habilita cronómetro opcional en niveles como Secundaria/Preparatoria */
  isTimedChallenge: boolean;
  timeLimitSeconds: number | null;
}

/**
 * Campos compartidos por cualquier ejercicio interactivo del motor de lecciones.
 */
export interface BaseQuestion {
  id: string;
  lessonId: string;
  orderIndex: number;
  type: QuestionType;
  difficulty: DifficultyTier;
  prompt: string;
  /** Contexto opcional: fórmula, fragmento de lectura o caso práctico */
  contextSnippet?: string;
  /** Pista opcional sin penalización severa para andamiaje pedagógico */
  hint?: string;
  /** Explicación formativa mostrada inmediatamente tras validar la respuesta */
  explanation: string;
  points: number;
}

export interface MultipleChoiceOption {
  id: string;
  text: string;
  /** Feedback específico opcional si el alumno elige este distractor */
  feedbackTag?: string;
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: "multiple_choice";
  payload: {
    options: MultipleChoiceOption[];
    correctOptionId: string;
  };
}

export interface FillBlankQuestion extends BaseQuestion {
  type: "fill_blank";
  payload: {
    /** Plantilla usando '{{blank}}' donde va el espacio a completar */
    templateWithBlank: string;
    /** Respuestas válidas aceptadas (ej. ["4", "cuatro"] o ["F = m * a", "m*a"]) */
    acceptedAnswers: string[];
    /** Banco opcional de chips sugeridos (ideal en Primaria/Secundaria) */
    wordBank?: string[];
    caseSensitive: boolean;
    placeholder?: string;
  };
}

export interface TrueFalseQuestion extends BaseQuestion {
  type: "true_false";
  payload: {
    statement: string;
    correctValue: boolean;
    /** Opciones breves de justificación para evitar adivinanza al azar (50/50) */
    justificationOptions?: {
      id: string;
      text: string;
    }[];
    correctJustificationId?: string;
  };
}

export interface OrderingStepItem {
  id: string;
  label: string;
}

export interface OrderingQuestion extends BaseQuestion {
  type: "ordering";
  payload: {
    /** Elementos presentados al alumno (se mezclan al renderizar) */
    items: OrderingStepItem[];
    /** Secuencia exacta de IDs en el orden lógico/algorítmico correcto */
    correctOrderIds: string[];
  };
}

/** Unión discriminada extensible para el motor polimórfico de ejercicios */
export type Question =
  | MultipleChoiceQuestion
  | FillBlankQuestion
  | TrueFalseQuestion
  | OrderingQuestion;

/** Respuesta enviada por el estudiante según el tipo de ejercicio */
export type QuestionSubmission =
  | {
      type: "multiple_choice";
      selectedOptionId: string;
    }
  | {
      type: "fill_blank";
      answerText: string;
    }
  | {
      type: "true_false";
      selectedValue: boolean;
      selectedJustificationId?: string;
    }
  | {
      type: "ordering";
      orderedIds: string[];
    };

/** Árbol enriquecido de unidad + nodos con estado calculado para la UI */
export interface LessonNodeView extends Lesson {
  status: LessonStatus;
  crowns: MasteryCrownLevel;
  bestAccuracyPercent: number;
  completedCount: number;
}

export interface UnitTreeView extends Unit {
  lessons: LessonNodeView[];
}
