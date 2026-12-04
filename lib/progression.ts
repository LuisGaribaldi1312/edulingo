import type {
  Lesson,
  LessonStatus,
  Subject,
  Unit,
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

export interface ResolvedSubjectStatus {
  subjectId: string;
  isUnlocked: boolean;
  isCompleted: boolean;
  completionPercent: number;
  totalStars: number;
  maxStars: number;
  previousSubjectName?: string;
}

/**
 * Resuelve el bloqueo secuencial de materias dentro de un nivel o carrera:
 * la materia 1 siempre está desbloqueada y la materia N solo se desbloquea
 * cuando la materia N-1 alcanza el 100% de sus lecciones aprobadas (>= 70%).
 */
export function resolveSubjectsWithLockStatus(
  subjects: readonly Subject[],
  units: readonly Unit[],
  lessons: readonly Lesson[],
  progressList: readonly UserLessonProgress[]
): ResolvedSubjectStatus[] {
  const sortedSubjects = [...subjects].sort(
    (a, b) => a.orderIndex - b.orderIndex
  );

  const unitsBySubject = new Map<string, Set<string>>();
  for (const unit of units) {
    let set = unitsBySubject.get(unit.subjectId);
    if (!set) {
      set = new Set<string>();
      unitsBySubject.set(unit.subjectId, set);
    }
    set.add(unit.id);
  }

  const results: ResolvedSubjectStatus[] = [];

  for (let i = 0; i < sortedSubjects.length; i += 1) {
    const subject = sortedSubjects[i]!;
    const unitIds = unitsBySubject.get(subject.id) ?? new Set<string>();
    const subjectLessons = lessons.filter((l) => unitIds.has(l.unitId));
    const resolved = resolveLessonsWithStatus(subjectLessons, progressList);
    const completionPercent = calculateSubjectCompletionPercent(resolved);
    const totalStars = resolved.reduce((acc, l) => acc + l.crowns, 0);
    const maxStars = resolved.length * 3;
    const isCompleted = resolved.length > 0 && completionPercent === 100;

    const prevStatus = i > 0 ? results[i - 1] : undefined;
    const prevSubject = i > 0 ? sortedSubjects[i - 1] : undefined;
    const isUnlocked = i === 0 || Boolean(prevStatus?.isCompleted);

    results.push({
      subjectId: subject.id,
      isUnlocked,
      isCompleted,
      completionPercent,
      totalStars,
      maxStars,
      previousSubjectName: prevSubject?.name,
    });
  }

  return results;
}

/**
 * Verifica si la materia a la que pertenece una lección está desbloqueada
 * según la progresión secuencial del nivel o carrera universitaria.
 */
export function isSubjectUnlockedForLesson(
  lessonId: string,
  allSubjects: readonly Subject[],
  units: readonly Unit[],
  lessons: readonly Lesson[],
  progressList: readonly UserLessonProgress[]
): { unlocked: boolean; previousSubjectName?: string } {
  const lesson = lessons.find((l) => l.id === lessonId);
  if (!lesson) return { unlocked: true };
  const unit = units.find((u) => u.id === lesson.unitId);
  if (!unit) return { unlocked: true };
  const subject = allSubjects.find((s) => s.id === unit.subjectId);
  if (!subject) return { unlocked: true };

  const peerSubjects = allSubjects.filter((s) =>
    subject.levelSlug === "universidad"
      ? s.levelSlug === "universidad" && s.careerSlug === subject.careerSlug
      : s.levelSlug === subject.levelSlug
  );

  const statuses = resolveSubjectsWithLockStatus(
    peerSubjects,
    units,
    lessons,
    progressList
  );
  const current = statuses.find((st) => st.subjectId === subject.id);
  if (!current) return { unlocked: true };

  return {
    unlocked: current.isUnlocked,
    previousSubjectName: current.previousSubjectName,
  };
}
