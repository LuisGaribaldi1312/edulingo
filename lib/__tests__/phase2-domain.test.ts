import { describe, expect, it } from "vitest";
import {
  SEED_LESSONS,
  SEED_QUESTIONS,
  SEED_SUBJECTS,
  SEED_UNITS,
} from "@/data/seed";
import {
  calculateLessonXp,
  calculateStudentLevel,
  canStartLesson,
  consumeHeart,
  updateStreak,
} from "@/lib/gamification";
import { gradeQuestion } from "@/lib/grading";
import {
  calculateSubjectCompletionPercent,
  getNextRecommendedLesson,
  resolveLessonsWithStatus,
  resolveSubjectsWithLockStatus,
} from "@/lib/progression";
import type {
  FillBlankQuestion,
  UserLessonProgress,
  UserProfile,
} from "@/types/edulingo";

describe("Fase 2 - Motor de Calificación (lib/grading.ts)", () => {
  it("califica correctamente multiple_choice y rechaza tipo discordante sin lanzar error", () => {
    const mcQuestion = SEED_QUESTIONS[0]!;
    const ok = gradeQuestion(mcQuestion, {
      type: "multiple_choice",
      selectedOptionId: "opt-1",
    });
    expect(ok.isCorrect).toBe(true);

    const mismatch = gradeQuestion(mcQuestion, {
      type: "true_false",
      value: true,
    });
    expect(mismatch.isCorrect).toBe(false);
  });

  it("normaliza espacios y tildes cuando caseSensitive es falso, y exige exactitud para fórmulas químicas", () => {
    const spanishFill: FillBlankQuestion = {
      id: "q-tilde",
      lessonId: "l-1",
      exerciseType: "fill_blank",
      prompt: "Proceso de cambio de vapor a líquido:",
      explanation: "La condensación forma las nubes.",
      points: 10,
      orderIndex: 1,
      payload: {
        sentenceTemplate: "El proceso se llama {{blank}}.",
      },
      answerKey: {
        acceptedValues: ["condensación"],
        caseSensitive: false,
      },
    };

    expect(
      gradeQuestion(spanishFill, {
        type: "fill_blank",
        value: "  CONDENSACION  ",
      }).isCorrect
    ).toBe(true);

    const chemFormula: FillBlankQuestion = {
      ...spanishFill,
      id: "q-chem",
      answerKey: {
        acceptedValues: ["NaCl", "H2O"],
        caseSensitive: true,
      },
    };

    expect(
      gradeQuestion(chemFormula, { type: "fill_blank", value: "nacl" })
        .isCorrect
    ).toBe(false);
    expect(
      gradeQuestion(chemFormula, { type: "fill_blank", value: " NaCl " })
        .isCorrect
    ).toBe(true);
  });

  it("valida igualdad estricta de secuencia en ordering", () => {
    const ordQuestion = SEED_QUESTIONS[2]!;
    expect(
      gradeQuestion(ordQuestion, {
        type: "ordering",
        orderedItemIds: ["p-1", "p-2", "p-3", "p-4"],
      }).isCorrect
    ).toBe(true);

    expect(
      gradeQuestion(ordQuestion, {
        type: "ordering",
        orderedItemIds: ["p-2", "p-1", "p-3", "p-4"],
      }).isCorrect
    ).toBe(false);
  });
});

describe("Fase 2 - Gamificación, Rachas y Vidas (lib/gamification.ts)", () => {
  it("calcula XP con bonos acotados y reducción en modo repaso", () => {
    const firstPerfect = calculateLessonXp({
      baseXp: 20,
      accuracyPercent: 100,
      currentStreak: 9,
      isFirstCompletion: true,
    });
    // 20 base + 5 precisión + 3 racha = 28
    expect(firstPerfect).toBe(28);

    const replayXp = calculateLessonXp({
      baseXp: 20,
      accuracyPercent: 100,
      currentStreak: 9,
      isFirstCompletion: false,
    });
    expect(replayXp).toBeLessThan(firstPerfect);
    expect(replayXp).toBeGreaterThanOrEqual(5);
  });

  it("actualiza rachas para mismo día, día consecutivo y salto de >= 2 días", () => {
    const first = updateStreak({
      currentStreak: 0,
      longestStreak: 0,
      lastActivityDate: null,
      activityDate: "2026-12-01",
    });
    expect(first.currentStreak).toBe(1);

    const sameDay = updateStreak({
      currentStreak: first.currentStreak,
      longestStreak: first.longestStreak,
      lastActivityDate: first.lastActivityDate,
      activityDate: "2026-12-01",
    });
    expect(sameDay.currentStreak).toBe(1);

    const nextDay = updateStreak({
      currentStreak: sameDay.currentStreak,
      longestStreak: sameDay.longestStreak,
      lastActivityDate: sameDay.lastActivityDate,
      activityDate: "2026-12-02",
    });
    expect(nextDay.currentStreak).toBe(2);
    expect(nextDay.longestStreak).toBe(2);

    const broken = updateStreak({
      currentStreak: nextDay.currentStreak,
      longestStreak: nextDay.longestStreak,
      lastActivityDate: nextDay.lastActivityDate,
      activityDate: "2026-12-05",
    });
    expect(broken.currentStreak).toBe(1);
    expect(broken.longestStreak).toBe(2);
  });

  it("gestiona corazones sin bajar de 0 y respeta practiceMode", () => {
    const profile: UserProfile = {
      id: "u-1",
      displayName: "Alumno",
      avatarUrl: null,
      activeLevelSlug: "primaria",
      totalXp: 0,
      currentStreak: 0,
      longestStreak: 0,
      hearts: 1,
      maxHearts: 5,
      lastActivityDate: null,
      createdAt: "2026-12-02T00:00:00Z",
      updatedAt: "2026-12-02T00:00:00Z",
    };

    const zeroed = consumeHeart(consumeHeart(profile));
    expect(zeroed.hearts).toBe(0);
    expect(canStartLesson(zeroed, false)).toBe(false);
    expect(canStartLesson(zeroed, true)).toBe(true);
  });

  it("calcula nivel progresivo del estudiante", () => {
    expect(calculateStudentLevel(0)).toEqual({
      level: 1,
      currentLevelXp: 0,
      nextLevelXp: 100,
      progressPercent: 0,
    });
    expect(calculateStudentLevel(150)).toEqual({
      level: 2,
      currentLevelXp: 50,
      nextLevelXp: 150,
      progressPercent: 33,
    });
  });
});

describe("Fase 2 - Progresión de Ruta (lib/progression.ts)", () => {
  const primariaLessons = SEED_LESSONS.slice(0, 2);

  it("desbloquea siempre la primera lección y bloquea la segunda hasta completar la primera", () => {
    const initial = resolveLessonsWithStatus(primariaLessons, []);
    expect(initial[0]?.status).toBe("available");
    expect(initial[1]?.status).toBe("locked");
    expect(getNextRecommendedLesson(initial)?.id).toBe(primariaLessons[0]?.id);
    expect(calculateSubjectCompletionPercent(initial)).toBe(0);

    const progressAfterFirst: UserLessonProgress[] = [
      {
        id: "prog-1",
        userId: "u-1",
        lessonId: primariaLessons[0]!.id,
        status: "completed",
        crowns: 2,
        bestScorePercent: 100,
        attemptsCount: 1,
        completedAt: "2026-12-02T10:00:00Z",
        updatedAt: "2026-12-02T10:00:00Z",
      },
    ];

    const updated = resolveLessonsWithStatus(
      primariaLessons,
      progressAfterFirst
    );
    expect(updated[0]?.status).toBe("completed");
    expect(updated[1]?.status).toBe("available");
    expect(getNextRecommendedLesson(updated)?.id).toBe(primariaLessons[1]?.id);
    expect(calculateSubjectCompletionPercent(updated)).toBe(50);
  });

  it("exige al menos 70% de aprobación en una lección para desbloquear la siguiente", () => {
    const failedAttempt: UserLessonProgress[] = [
      {
        id: "prog-fail",
        userId: "u-1",
        lessonId: primariaLessons[0]!.id,
        status: "completed",
        crowns: 1,
        bestScorePercent: 60,
        attemptsCount: 1,
        completedAt: null,
        updatedAt: "2026-12-03T10:00:00Z",
      },
    ];

    const stillLocked = resolveLessonsWithStatus(
      primariaLessons,
      failedAttempt
    );
    expect(stillLocked[0]?.status).toBe("in_progress");
    expect(stillLocked[1]?.status).toBe("locked");

    const passedAttempt: UserLessonProgress[] = [
      {
        ...failedAttempt[0]!,
        bestScorePercent: 70,
        crowns: 2,
      },
    ];

    const unlocked = resolveLessonsWithStatus(primariaLessons, passedAttempt);
    expect(unlocked[0]?.status).toBe("completed");
    expect(unlocked[1]?.status).toBe("available");
  });

  it("desbloquea únicamente la primera materia y bloquea las demás hasta completar la anterior al 100% (>=70%)", () => {
    const primariaSubjects = SEED_SUBJECTS.filter(
      (s) => s.levelSlug === "primaria"
    ).slice(0, 3);

    const initialStatuses = resolveSubjectsWithLockStatus(
      primariaSubjects,
      SEED_UNITS,
      SEED_LESSONS,
      []
    );
    expect(initialStatuses[0]?.isUnlocked).toBe(true);
    expect(initialStatuses[1]?.isUnlocked).toBe(false);
    expect(initialStatuses[2]?.isUnlocked).toBe(false);

    // Completar todas las lecciones de la materia 1 con >= 70%
    const firstSubjectUnitIds = new Set(
      SEED_UNITS.filter((u) => u.subjectId === primariaSubjects[0]!.id).map(
        (u) => u.id
      )
    );
    const firstSubjectLessons = SEED_LESSONS.filter((l) =>
      firstSubjectUnitIds.has(l.unitId)
    );
    const completedFirstSubject: UserLessonProgress[] = firstSubjectLessons.map(
      (l, idx) => ({
        id: `prog-s1-${idx}`,
        userId: "u-1",
        lessonId: l.id,
        status: "completed",
        crowns: 2,
        bestScorePercent: 80,
        attemptsCount: 1,
        completedAt: "2026-12-03T12:00:00Z",
        updatedAt: "2026-12-03T12:00:00Z",
      })
    );

    const afterFirstSubject = resolveSubjectsWithLockStatus(
      primariaSubjects,
      SEED_UNITS,
      SEED_LESSONS,
      completedFirstSubject
    );
    expect(afterFirstSubject[0]?.isCompleted).toBe(true);
    expect(afterFirstSubject[1]?.isUnlocked).toBe(true);
    expect(afterFirstSubject[2]?.isUnlocked).toBe(false);
  });
});
