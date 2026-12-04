import type {
  Lesson,
  LessonStatus,
  UserLessonProgress,
} from "@/types/edulingo";

export const MIN_PASSING_SCORE_PERCENT = 70;

export interface ResolvedLesson extends Lesson {
  status: LessonStatus;
  bestScorePercent: number;
  attempts: number;
  crowns: number;
}

export function hasPassedLesson(
  progress?: Pick<UserLessonProgress, "status" | "bestScorePercent"> | null
): boolean {
  if (!progress) return false;
  return (
    progress.status === "completed" &&
    clampScorePercent(progress.bestScorePercent) >= MIN_PASSING_SCORE_PERCENT
  );
}

function clampScorePercent(score: number): number {
  if (!Number.isFinite(score)) {
    return 0;
  }
  return Math.min(100, Math.max(0, Math.round(score)));
}

function clampCrowns(crowns: number): number {
  if (!Number.isFinite(crowns)) {
    return 0;
  }
  return Math.min(3, Math.max(0, Math.floor(crowns)));
}

/**
 * Ordena las lecciones por `orderIndex` y calcula de forma determinista el estado
 * desbloqueado o bloqueado de cada nodo en la ruta de aprendizaje.
 */
export function resolveLessonsWithStatus(
  lessons: readonly Lesson[],
  progressList: readonly UserLessonProgress[]
): ResolvedLesson[] {
  if (lessons.length === 0) {
    return [];
  }

  const sortedLessons = [...lessons].sort((a, b) => {
    if (a.orderIndex !== b.orderIndex) {
      return a.orderIndex - b.orderIndex;
    }
    return a.id.localeCompare(b.id);
  });

  const progressByLessonId = new Map<string, UserLessonProgress>();
  for (const record of progressList) {
    progressByLessonId.set(record.lessonId, record);
  }

  const resolvedLessons: ResolvedLesson[] = [];
  const completedLessonIds = new Set<string>();

  for (let index = 0; index < sortedLessons.length; index += 1) {
    const lesson = sortedLessons[index];
    if (!lesson) {
      continue;
    }

    const explicitProgress = progressByLessonId.get(lesson.id);
    const previousResolved = index > 0 ? resolvedLessons[index - 1] : undefined;
    const isPreviousCompleted = previousResolved?.status === "completed";

    const hasSatisfiedPrerequisite =
      lesson.prerequisiteLessonId !== null
        ? completedLessonIds.has(lesson.prerequisiteLessonId)
        : isPreviousCompleted;

    let resolvedStatus: LessonStatus;
    const explicitPassed = hasPassedLesson(explicitProgress);

    if (index === 0) {
      if (explicitPassed) {
        resolvedStatus = "completed";
      } else if (explicitProgress && explicitProgress.status !== "locked") {
        resolvedStatus = "in_progress";
      } else {
        resolvedStatus = "available";
      }
    } else if (isPreviousCompleted && hasSatisfiedPrerequisite) {
      if (explicitPassed) {
        resolvedStatus = "completed";
      } else if (explicitProgress && explicitProgress.status !== "locked") {
        resolvedStatus = "in_progress";
      } else {
        resolvedStatus = "available";
      }
    } else {
      resolvedStatus = "locked";
    }

    if (resolvedStatus === "completed") {
      completedLessonIds.add(lesson.id);
    }

    resolvedLessons.push({
      ...lesson,
      status: resolvedStatus,
      bestScorePercent: explicitProgress
        ? clampScorePercent(explicitProgress.bestScorePercent)
        : 0,
      attempts: explicitProgress
        ? Math.max(0, Math.floor(explicitProgress.attemptsCount))
        : 0,
      crowns: explicitProgress ? clampCrowns(explicitProgress.crowns) : 0,
    });
  }

  return resolvedLessons;
}

/**
 * Devuelve la siguiente lección sugerida para estudiar:
 * 1) La primera con estado `'in_progress'` o `'available'`.
 * 2) La última lección de la ruta si todas están `'completed'`.
 * 3) `null` únicamente cuando la lista está vacía.
 */
export function getNextRecommendedLesson(
  orderedLessons: readonly ResolvedLesson[]
): ResolvedLesson | null {
  if (orderedLessons.length === 0) {
    return null;
  }

  const activeOrAvailable = orderedLessons.find(
    (lesson) => lesson.status === "in_progress" || lesson.status === "available"
  );

  if (activeOrAvailable) {
    return activeOrAvailable;
  }

  return orderedLessons[orderedLessons.length - 1] ?? null;
}

/**
 * Calcula el porcentaje entero redondeado (`0` a `100`) de lecciones con estado `'completed'`.
 */
export function calculateSubjectCompletionPercent(
  orderedLessons: ReadonlyArray<Pick<ResolvedLesson, "status">>
): number {
  if (orderedLessons.length === 0) {
    return 0;
  }

  const completedCount = orderedLessons.reduce(
    (acc, lesson) => (lesson.status === "completed" ? acc + 1 : acc),
    0
  );

  return Math.min(
    100,
    Math.max(0, Math.round((completedCount / orderedLessons.length) * 100))
  );
}
