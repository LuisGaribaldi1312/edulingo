"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import {
  SEED_LESSONS,
  SEED_LEVELS,
  SEED_QUESTIONS,
  SEED_SUBJECTS,
  SEED_UNITS,
} from "@/data/seed";
import {
  calculateLessonXpBreakdown,
  calculateStudentLevel,
  canStartLesson,
  consumeHeart,
  type LessonXpBreakdown,
  type StudentLevelInfo,
  updateStreak,
} from "@/lib/gamification";
import type {
  AcademicLevelSlug,
  UserLessonProgress,
  UserMistake,
  UserProfile,
} from "@/types/edulingo";

const STORAGE_KEY = "edulingo_student_state_v1";

interface PersistedStudentState {
  profile: UserProfile;
  activeSubjectByLevel: Record<AcademicLevelSlug, string>;
  progressList: UserLessonProgress[];
  mistakes: UserMistake[];
  practiceMode: boolean;
}

export interface CompleteLessonOutcome {
  xpBreakdown: LessonXpBreakdown;
  totalXpEarned: number;
  crownsEarned: number;
  streakIncremented: boolean;
  newStreak: number;
}

interface EdulingoContextValue {
  hydrated: boolean;
  profile: UserProfile;
  studentLevel: StudentLevelInfo;
  practiceMode: boolean;
  progressList: UserLessonProgress[];
  mistakes: UserMistake[];
  pendingMistakesCount: number;
  activeSubjectId: string;
  setActiveLevel: (slug: AcademicLevelSlug) => void;
  setActiveSubject: (levelSlug: AcademicLevelSlug, subjectId: string) => void;
  togglePracticeMode: (force?: boolean) => void;
  canPlayLesson: (isPractice?: boolean) => boolean;
  loseHeart: () => void;
  refillAllHearts: () => void;
  recordMistake: (questionId: string, lessonId: string) => void;
  resolveMistakeAttempt: (questionId: string, wasCorrect: boolean) => void;
  markLessonInProgress: (lessonId: string) => void;
  completeLessonSession: (params: {
    lessonId: string;
    correctCount: number;
    totalQuestions: number;
    isPracticeSession?: boolean;
  }) => CompleteLessonOutcome;
  resetDemoProgress: () => void;
}

function getLocalIsoDate(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function createDefaultState(): PersistedStudentState {
  const nowIso = new Date().toISOString();
  const defaultMap: Record<AcademicLevelSlug, string> = {
    primaria:
      SEED_SUBJECTS.find((s) => s.levelSlug === "primaria")?.id ?? "",
    secundaria:
      SEED_SUBJECTS.find((s) => s.levelSlug === "secundaria")?.id ?? "",
    preparatoria:
      SEED_SUBJECTS.find((s) => s.levelSlug === "preparatoria")?.id ?? "",
    universidad:
      SEED_SUBJECTS.find((s) => s.levelSlug === "universidad")?.id ?? "",
  };

  return {
    profile: {
      id: "00000000-0000-4000-8000-000000000001",
      displayName: "Estudiante EDULINGO",
      avatarUrl: null,
      activeLevelSlug: "primaria",
      totalXp: 0,
      currentStreak: 0,
      longestStreak: 0,
      hearts: 5,
      maxHearts: 5,
      lastActivityDate: null,
      createdAt: nowIso,
      updatedAt: nowIso,
    },
    activeSubjectByLevel: defaultMap,
    progressList: [],
    mistakes: [],
    practiceMode: false,
  };
}

function computeCrownsFromAccuracy(accuracyPercent: number): number {
  if (accuracyPercent >= 100) return 3;
  if (accuracyPercent >= 85) return 2;
  if (accuracyPercent >= 60) return 1;
  return 1;
}

function nextLeitnerReviewIso(box: 1 | 2 | 3 | 4 | 5): string {
  const hoursByBox: Record<1 | 2 | 3 | 4 | 5, number> = {
    1: 0,
    2: 4,
    3: 24,
    4: 72,
    5: 168,
  };
  return new Date(Date.now() + hoursByBox[box] * 3_600_000).toISOString();
}

const EdulingoContext = createContext<EdulingoContextValue | null>(null);

export function EdulingoProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedStudentState>(createDefaultState);
  const [hydrated, setHydrated] = useState<boolean>(false);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<PersistedStudentState>;
        if (parsed && parsed.profile && Array.isArray(parsed.progressList)) {
          const fallback = createDefaultState();
          setState({
            profile: { ...fallback.profile, ...parsed.profile },
            activeSubjectByLevel: {
              ...fallback.activeSubjectByLevel,
              ...(parsed.activeSubjectByLevel ?? {}),
            },
            progressList: parsed.progressList,
            mistakes: Array.isArray(parsed.mistakes) ? parsed.mistakes : [],
            practiceMode: Boolean(parsed.practiceMode),
          });
        }
      }
    } catch {
      // Si el almacenamiento está corrupto o deshabilitado, continuamos con el estado base
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignorar cuota excedida o modo incógnito restringido
    }
  }, [state, hydrated]);

  const setActiveLevel = useCallback((slug: AcademicLevelSlug) => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        activeLevelSlug: slug,
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const setActiveSubject = useCallback(
    (levelSlug: AcademicLevelSlug, subjectId: string) => {
      setState((prev) => ({
        ...prev,
        activeSubjectByLevel: {
          ...prev.activeSubjectByLevel,
          [levelSlug]: subjectId,
        },
      }));
    },
    []
  );

  const togglePracticeMode = useCallback((force?: boolean) => {
    setState((prev) => ({
      ...prev,
      practiceMode: force !== undefined ? force : !prev.practiceMode,
    }));
  }, []);

  const canPlayLesson = useCallback(
    (isPractice?: boolean) => {
      return canStartLesson(
        state.profile,
        isPractice ?? state.practiceMode
      );
    },
    [state.profile, state.practiceMode]
  );

  const loseHeart = useCallback(() => {
    setState((prev) => {
      if (prev.practiceMode) {
        return prev;
      }
      return {
        ...prev,
        profile: {
          ...consumeHeart(prev.profile),
          updatedAt: new Date().toISOString(),
        },
      };
    });
  }, []);

  const refillAllHearts = useCallback(() => {
    setState((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        hearts: prev.profile.maxHearts,
        updatedAt: new Date().toISOString(),
      },
    }));
  }, []);

  const recordMistake = useCallback((questionId: string, lessonId: string) => {
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const existingIdx = prev.mistakes.findIndex(
        (m) => m.questionId === questionId
      );
      if (existingIdx >= 0) {
        const current = prev.mistakes[existingIdx]!;
        const updatedItem: UserMistake = {
          ...current,
          mistakeCount: current.mistakeCount + 1,
          masteryBox: 1,
          nextReviewAt: nowIso,
          lastMistakeAt: nowIso,
          resolved: false,
        };
        const copy = [...prev.mistakes];
        copy[existingIdx] = updatedItem;
        return { ...prev, mistakes: copy };
      }

      const newItem: UserMistake = {
        id: `mistake-${questionId}`,
        userId: prev.profile.id,
        questionId,
        lessonId,
        mistakeCount: 1,
        masteryBox: 1,
        nextReviewAt: nowIso,
        lastMistakeAt: nowIso,
        resolved: false,
      };
      return {
        ...prev,
        mistakes: [newItem, ...prev.mistakes],
      };
    });
  }, []);

  const resolveMistakeAttempt = useCallback(
    (questionId: string, wasCorrect: boolean) => {
      const nowIso = new Date().toISOString();
      setState((prev) => {
        const idx = prev.mistakes.findIndex(
          (m) => m.questionId === questionId
        );
        if (idx === -1) return prev;
        const item = prev.mistakes[idx]!;
        const nextBox = wasCorrect
          ? (Math.min(5, item.masteryBox + 1) as 1 | 2 | 3 | 4 | 5)
          : 1;
        const resolved = wasCorrect && nextBox >= 3;

        const nextMistakes = [...prev.mistakes];
        nextMistakes[idx] = {
          ...item,
          masteryBox: nextBox,
          mistakeCount: wasCorrect ? item.mistakeCount : item.mistakeCount + 1,
          nextReviewAt: nextLeitnerReviewIso(nextBox),
          lastMistakeAt: wasCorrect ? item.lastMistakeAt : nowIso,
          resolved,
        };

        // Recompensa motivacional: recuperar +1 corazón al dominar un error
        const bonusHeart = wasCorrect
          ? Math.min(prev.profile.maxHearts, prev.profile.hearts + 1)
          : prev.profile.hearts;

        return {
          ...prev,
          profile: {
            ...prev.profile,
            hearts: bonusHeart,
            totalXp: wasCorrect ? prev.profile.totalXp + 5 : prev.profile.totalXp,
            updatedAt: nowIso,
          },
          mistakes: nextMistakes,
        };
      });
    },
    []
  );

  const markLessonInProgress = useCallback((lessonId: string) => {
    const nowIso = new Date().toISOString();
    setState((prev) => {
      const existing = prev.progressList.find((p) => p.lessonId === lessonId);
      if (existing && existing.status === "completed") {
        return prev;
      }
      if (existing) {
        return {
          ...prev,
          progressList: prev.progressList.map((p) =>
            p.lessonId === lessonId
              ? { ...p, status: "in_progress", updatedAt: nowIso }
              : p
          ),
        };
      }
      const created: UserLessonProgress = {
        id: `prog-${lessonId}`,
        userId: prev.profile.id,
        lessonId,
        status: "in_progress",
        crowns: 0,
        bestScorePercent: 0,
        attemptsCount: 0,
        completedAt: null,
        updatedAt: nowIso,
      };
      return {
        ...prev,
        progressList: [...prev.progressList, created],
      };
    });
  }, []);

  const completeLessonSession = useCallback(
    (params: {
      lessonId: string;
      correctCount: number;
      totalQuestions: number;
      isPracticeSession?: boolean;
    }): CompleteLessonOutcome => {
      const lesson = SEED_LESSONS.find((l) => l.id === params.lessonId);
      const unit = lesson
        ? SEED_UNITS.find((u) => u.id === lesson.unitId)
        : undefined;
      const subject = unit
        ? SEED_SUBJECTS.find((s) => s.id === unit.subjectId)
        : undefined;
      const level = subject
        ? SEED_LEVELS.find((lv) => lv.id === subject.levelId)
        : undefined;

      const accuracyPercent =
        params.totalQuestions > 0
          ? Math.round((params.correctCount / params.totalQuestions) * 100)
          : 100;

      const existingProgress = state.progressList.find(
        (p) => p.lessonId === params.lessonId
      );
      const isFirstCompletion = existingProgress?.status !== "completed";

      const todayIso = getLocalIsoDate();
      const streakResult = updateStreak({
        currentStreak: state.profile.currentStreak,
        longestStreak: state.profile.longestStreak,
        lastActivityDate: state.profile.lastActivityDate,
        activityDate: todayIso,
      });

      const baseBreakdown = calculateLessonXpBreakdown({
        baseXp: lesson?.xpReward ?? 20,
        accuracyPercent,
        currentStreak: streakResult.currentStreak,
        isFirstCompletion,
      });

      const levelMultiplier = level?.xpMultiplier ?? 1;
      const totalXpEarned = Math.max(
        5,
        Math.round(baseBreakdown.totalXp * levelMultiplier)
      );

      const crownsEarned = computeCrownsFromAccuracy(accuracyPercent);
      const nowIso = new Date().toISOString();

      setState((prev) => {
        const prevProg = prev.progressList.find(
          (p) => p.lessonId === params.lessonId
        );

        const nextRecord: UserLessonProgress = prevProg
          ? {
              ...prevProg,
              status: "completed",
              crowns: Math.max(prevProg.crowns, crownsEarned),
              bestScorePercent: Math.max(
                prevProg.bestScorePercent,
                accuracyPercent
              ),
              attemptsCount: prevProg.attemptsCount + 1,
              completedAt: prevProg.completedAt ?? nowIso,
              updatedAt: nowIso,
            }
          : {
              id: `prog-${params.lessonId}`,
              userId: prev.profile.id,
              lessonId: params.lessonId,
              status: "completed",
              crowns: crownsEarned,
              bestScorePercent: accuracyPercent,
              attemptsCount: 1,
              completedAt: nowIso,
              updatedAt: nowIso,
            };

        const otherRecords = prev.progressList.filter(
          (p) => p.lessonId !== params.lessonId
        );

        return {
          ...prev,
          profile: {
            ...prev.profile,
            totalXp: prev.profile.totalXp + totalXpEarned,
            currentStreak: streakResult.currentStreak,
            longestStreak: streakResult.longestStreak,
            lastActivityDate: streakResult.lastActivityDate,
            updatedAt: nowIso,
          },
          progressList: [...otherRecords, nextRecord],
        };
      });

      return {
        xpBreakdown: baseBreakdown,
        totalXpEarned,
        crownsEarned,
        streakIncremented: streakResult.wasIncremented,
        newStreak: streakResult.currentStreak,
      };
    },
    [state.profile, state.progressList]
  );

  const resetDemoProgress = useCallback(() => {
    const fresh = createDefaultState();
    setState(fresh);
  }, []);

  const studentLevel = useMemo(
    () => calculateStudentLevel(state.profile.totalXp),
    [state.profile.totalXp]
  );

  const pendingMistakesCount = useMemo(
    () => state.mistakes.filter((m) => !m.resolved).length,
    [state.mistakes]
  );

  const activeSubjectId =
    state.activeSubjectByLevel[state.profile.activeLevelSlug] ||
    SEED_SUBJECTS.find((s) => s.levelSlug === state.profile.activeLevelSlug)
      ?.id ||
    "";

  const value = useMemo<EdulingoContextValue>(
    () => ({
      hydrated,
      profile: state.profile,
      studentLevel,
      practiceMode: state.practiceMode,
      progressList: state.progressList,
      mistakes: state.mistakes,
      pendingMistakesCount,
      activeSubjectId,
      setActiveLevel,
      setActiveSubject,
      togglePracticeMode,
      canPlayLesson,
      loseHeart,
      refillAllHearts,
      recordMistake,
      resolveMistakeAttempt,
      markLessonInProgress,
      completeLessonSession,
      resetDemoProgress,
    }),
    [
      hydrated,
      state.profile,
      studentLevel,
      state.practiceMode,
      state.progressList,
      state.mistakes,
      pendingMistakesCount,
      activeSubjectId,
      setActiveLevel,
      setActiveSubject,
      togglePracticeMode,
      canPlayLesson,
      loseHeart,
      refillAllHearts,
      recordMistake,
      resolveMistakeAttempt,
      markLessonInProgress,
      completeLessonSession,
      resetDemoProgress,
    ]
  );

  return (
    <EdulingoContext.Provider value={value}>
      {children}
    </EdulingoContext.Provider>
  );
}

export function useEdulingo(): EdulingoContextValue {
  const ctx = useContext(EdulingoContext);
  if (!ctx) {
    throw new Error("useEdulingo debe usarse dentro de <EdulingoProvider>");
  }
  return ctx;
}

export function findQuestionWithContext(questionId: string) {
  const question = SEED_QUESTIONS.find((q) => q.id === questionId);
  if (!question) return null;
  const lesson = SEED_LESSONS.find((l) => l.id === question.lessonId);
  const unit = lesson
    ? SEED_UNITS.find((u) => u.id === lesson.unitId)
    : undefined;
  const subject = unit
    ? SEED_SUBJECTS.find((s) => s.id === unit.subjectId)
    : undefined;
  return { question, lesson, unit, subject };
}
