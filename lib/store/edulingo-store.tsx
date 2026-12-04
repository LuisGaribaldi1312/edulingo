"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  getCatalogQuestionById,
  SEED_LESSONS,
  SEED_LEVELS,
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
import { MIN_PASSING_SCORE_PERCENT } from "@/lib/progression";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";
import { isSupabaseConfigured } from "@/lib/supabase/config";
import {
  fetchCloudStudentBundle,
  mergeLocalAndCloudBundle,
  upsertCloudLessonProgress,
  upsertCloudMistake,
  upsertCloudProfile,
} from "@/lib/supabase/persistence";
import type {
  AcademicLevelSlug,
  UserLessonProgress,
  UserMistake,
  UserProfile,
} from "@/types/edulingo";

const STORAGE_KEY = "edulingo_student_state_v1";
const JUST_COMPLETED_KEY = "edulingo_just_completed_lesson_v1";

export type CloudSyncStatus =
  | "unconfigured"
  | "guest"
  | "syncing"
  | "synced";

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
  passed: boolean;
  requiredScorePercent: number;
}

interface EdulingoContextValue {
  hydrated: boolean;
  isCloudConfigured: boolean;
  authUserId: string | null;
  authEmail: string | null;
  syncStatus: CloudSyncStatus;
  profile: UserProfile;
  studentLevel: StudentLevelInfo;
  practiceMode: boolean;
  progressList: UserLessonProgress[];
  mistakes: UserMistake[];
  pendingMistakesCount: number;
  activeSubjectId: string;
  justCompletedLessonId: string | null;
  clearJustCompletedLesson: () => void;
  syncNow: () => Promise<void>;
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
  signOutUser: () => Promise<void>;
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
    primaria: SEED_SUBJECTS.find((s) => s.levelSlug === "primaria")?.id ?? "",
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
  if (accuracyPercent >= 70) return 2;
  if (accuracyPercent >= 1) return 1;
  return 0;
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
  const cloudConfigured = useMemo(() => isSupabaseConfigured(), []);

  const [authUserId, setAuthUserId] = useState<string | null>(null);
  const [authEmail, setAuthEmail] = useState<string | null>(null);
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>(
    cloudConfigured ? "guest" : "unconfigured"
  );
  const [justCompletedLessonId, setJustCompletedLessonId] = useState<
    string | null
  >(null);

  const stateRef = useRef<PersistedStudentState>(state);
  stateRef.current = state;

  const clearJustCompletedLesson = useCallback(() => {
    setJustCompletedLessonId(null);
    try {
      window.sessionStorage.removeItem(JUST_COMPLETED_KEY);
    } catch {
      // Ignorar
    }
  }, []);

  // 1. Hidratación local (Offline-First)
  useEffect(() => {
    try {
      const pendingAnimLesson =
        window.sessionStorage.getItem(JUST_COMPLETED_KEY);
      if (pendingAnimLesson) {
        setJustCompletedLessonId(pendingAnimLesson);
      }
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
      // Continuar con estado base si el almacenamiento local está restringido
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignorar errores de almacenamiento local lleno
    }
  }, [state, hydrated]);

  // 2. Suscripción a Supabase Auth + Sincronización Inicial Nube <-> Local
  useEffect(() => {
    if (!hydrated || !cloudConfigured) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    let mounted = true;

    const handleSessionUser = async (
      userId: string | null,
      email: string | null,
      displayMeta?: string
    ) => {
      if (!mounted) return;
      setAuthUserId(userId);
      setAuthEmail(email);

      if (!userId) {
        setSyncStatus("guest");
        return;
      }

      setSyncStatus("syncing");
      try {
        const cloudBundle = await fetchCloudStudentBundle(supabase, userId);
        const currentLocal = stateRef.current;
        const friendlyName =
          displayMeta || (email ? email.split("@")[0] ?? "Estudiante" : "Estudiante");

        const { mergedProfile, mergedProgress, mergedMistakes } =
          mergeLocalAndCloudBundle({
            userId,
            emailOrName: friendlyName,
            localProfile: currentLocal.profile,
            localProgress: currentLocal.progressList,
            localMistakes: currentLocal.mistakes,
            cloud: cloudBundle,
          });

        if (!mounted) return;
        setState((prev) => ({
          ...prev,
          profile: mergedProfile,
          progressList: mergedProgress,
          mistakes: mergedMistakes,
        }));

        await upsertCloudProfile(supabase, mergedProfile);
        await Promise.all([
          ...mergedProgress.map((rec) =>
            upsertCloudLessonProgress(supabase, userId, rec)
          ),
          ...mergedMistakes.map((mis) =>
            upsertCloudMistake(supabase, userId, mis)
          ),
        ]);

        if (mounted) {
          setSyncStatus("synced");
        }
      } catch {
        if (mounted) {
          setSyncStatus("guest");
        }
      }
    };

    void supabase.auth.getUser().then(({ data }) => {
      const user = data.user;
      const metaName =
        typeof user?.user_metadata?.display_name === "string"
          ? user.user_metadata.display_name
          : undefined;
      void handleSessionUser(user?.id ?? null, user?.email ?? null, metaName);
    });

    const { data: authListener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const user = session?.user;
        const metaName =
          typeof user?.user_metadata?.display_name === "string"
            ? user.user_metadata.display_name
            : undefined;
        void handleSessionUser(user?.id ?? null, user?.email ?? null, metaName);
      }
    );

    return () => {
      mounted = false;
      authListener.subscription.unsubscribe();
    };
  }, [hydrated, cloudConfigured]);

  const syncNow = useCallback(async () => {
    if (!authUserId || !cloudConfigured) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    setSyncStatus("syncing");
    try {
      const cloudBundle = await fetchCloudStudentBundle(supabase, authUserId);
      const currentLocal = stateRef.current;
      const { mergedProfile, mergedProgress, mergedMistakes } =
        mergeLocalAndCloudBundle({
          userId: authUserId,
          emailOrName: currentLocal.profile.displayName,
          localProfile: currentLocal.profile,
          localProgress: currentLocal.progressList,
          localMistakes: currentLocal.mistakes,
          cloud: cloudBundle,
        });

      setState((prev) => ({
        ...prev,
        profile: mergedProfile,
        progressList: mergedProgress,
        mistakes: mergedMistakes,
      }));
      setSyncStatus("synced");
    } catch {
      setSyncStatus("guest");
    }
  }, [authUserId, cloudConfigured]);

  // 3. Sincronización automática multi-dispositivo (Supabase Realtime + Focus/Visibility)
  useEffect(() => {
    if (!hydrated || !cloudConfigured || !authUserId) return;
    const supabase = getSupabaseBrowserClient();
    if (!supabase) return;

    const handleVisibilityOrFocus = () => {
      if (document.visibilityState === "visible") {
        void syncNow();
      }
    };

    window.addEventListener("focus", handleVisibilityOrFocus);
    document.addEventListener("visibilitychange", handleVisibilityOrFocus);

    const channel = supabase
      .channel(`edulingo-sync-${authUserId}`)
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "user_profiles",
          filter: `id=eq.${authUserId}`,
        },
        () => {
          void syncNow();
        }
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "user_lesson_progress",
          filter: `user_id=eq.${authUserId}`,
        },
        () => {
          void syncNow();
        }
      )
      .on(
        "postgres_changes",
        {
          event: "*",
          schema: "public",
          table: "user_mistakes",
          filter: `user_id=eq.${authUserId}`,
        },
        () => {
          void syncNow();
        }
      )
      .subscribe();

    return () => {
      window.removeEventListener("focus", handleVisibilityOrFocus);
      document.removeEventListener("visibilitychange", handleVisibilityOrFocus);
      void supabase.removeChannel(channel);
    };
  }, [hydrated, cloudConfigured, authUserId, syncNow]);

  const syncProfileIfAuthenticated = useCallback(
    (nextProfile: UserProfile) => {
      if (!authUserId) return;
      const supabase = getSupabaseBrowserClient();
      if (!supabase) return;
      setSyncStatus("syncing");
      void upsertCloudProfile(supabase, { ...nextProfile, id: authUserId })
        .then(() => setSyncStatus("synced"))
        .catch(() => setSyncStatus("guest"));
    },
    [authUserId]
  );

  const setActiveLevel = useCallback(
    (slug: AcademicLevelSlug) => {
      const nextProfile: UserProfile = {
        ...stateRef.current.profile,
        activeLevelSlug: slug,
        updatedAt: new Date().toISOString(),
      };
      setState((prev) => ({ ...prev, profile: nextProfile }));
      syncProfileIfAuthenticated(nextProfile);
    },
    [syncProfileIfAuthenticated]
  );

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
    if (stateRef.current.practiceMode) return;
    const nextProfile: UserProfile = {
      ...consumeHeart(stateRef.current.profile),
      updatedAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, profile: nextProfile }));
    syncProfileIfAuthenticated(nextProfile);
  }, [syncProfileIfAuthenticated]);

  const refillAllHearts = useCallback(() => {
    const nextProfile: UserProfile = {
      ...stateRef.current.profile,
      hearts: stateRef.current.profile.maxHearts,
      updatedAt: new Date().toISOString(),
    };
    setState((prev) => ({ ...prev, profile: nextProfile }));
    syncProfileIfAuthenticated(nextProfile);
  }, [syncProfileIfAuthenticated]);

  const recordMistake = useCallback(
    (questionId: string, lessonId: string) => {
      const nowIso = new Date().toISOString();
      const prev = stateRef.current;
      const existingIdx = prev.mistakes.findIndex(
        (m) => m.questionId === questionId
      );

      let targetMistake: UserMistake;
      let nextMistakes: UserMistake[];

      if (existingIdx >= 0) {
        const current = prev.mistakes[existingIdx]!;
        targetMistake = {
          ...current,
          mistakeCount: current.mistakeCount + 1,
          masteryBox: 1,
          nextReviewAt: nowIso,
          lastMistakeAt: nowIso,
          resolved: false,
        };
        nextMistakes = [...prev.mistakes];
        nextMistakes[existingIdx] = targetMistake;
      } else {
        targetMistake = {
          id: `mistake-${questionId}`,
          userId: authUserId ?? prev.profile.id,
          questionId,
          lessonId,
          mistakeCount: 1,
          masteryBox: 1,
          nextReviewAt: nowIso,
          lastMistakeAt: nowIso,
          resolved: false,
        };
        nextMistakes = [targetMistake, ...prev.mistakes];
      }

      setState((s) => ({ ...s, mistakes: nextMistakes }));

      if (authUserId) {
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          void upsertCloudMistake(supabase, authUserId, targetMistake);
        }
      }
    },
    [authUserId]
  );

  const resolveMistakeAttempt = useCallback(
    (questionId: string, wasCorrect: boolean) => {
      const nowIso = new Date().toISOString();
      const prev = stateRef.current;
      const idx = prev.mistakes.findIndex((m) => m.questionId === questionId);
      if (idx === -1) return;

      const item = prev.mistakes[idx]!;
      const nextBox = wasCorrect
        ? (Math.min(5, item.masteryBox + 1) as 1 | 2 | 3 | 4 | 5)
        : 1;
      const resolved = wasCorrect && nextBox >= 3;

      const updatedMistake: UserMistake = {
        ...item,
        masteryBox: nextBox,
        mistakeCount: wasCorrect ? item.mistakeCount : item.mistakeCount + 1,
        nextReviewAt: nextLeitnerReviewIso(nextBox),
        lastMistakeAt: wasCorrect ? item.lastMistakeAt : nowIso,
        resolved,
      };

      const nextMistakes = [...prev.mistakes];
      nextMistakes[idx] = updatedMistake;

      const bonusHeart = wasCorrect
        ? Math.min(prev.profile.maxHearts, prev.profile.hearts + 1)
        : prev.profile.hearts;

      const nextProfile: UserProfile = {
        ...prev.profile,
        hearts: bonusHeart,
        totalXp: wasCorrect ? prev.profile.totalXp + 5 : prev.profile.totalXp,
        updatedAt: nowIso,
      };

      setState((s) => ({
        ...s,
        profile: nextProfile,
        mistakes: nextMistakes,
      }));

      if (authUserId) {
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          void Promise.all([
            upsertCloudProfile(supabase, { ...nextProfile, id: authUserId }),
            upsertCloudMistake(supabase, authUserId, updatedMistake),
          ]);
        }
      }
    },
    [authUserId]
  );

  const markLessonInProgress = useCallback(
    (lessonId: string) => {
      const nowIso = new Date().toISOString();
      const prev = stateRef.current;
      const existing = prev.progressList.find((p) => p.lessonId === lessonId);
      if (existing && existing.status === "completed") {
        return;
      }

      const targetRecord: UserLessonProgress = existing
        ? { ...existing, status: "in_progress", updatedAt: nowIso }
        : {
            id: `prog-${lessonId}`,
            userId: authUserId ?? prev.profile.id,
            lessonId,
            status: "in_progress",
            crowns: 0,
            bestScorePercent: 0,
            attemptsCount: 0,
            completedAt: null,
            updatedAt: nowIso,
          };

      setState((s) => ({
        ...s,
        progressList: [
          ...s.progressList.filter((p) => p.lessonId !== lessonId),
          targetRecord,
        ],
      }));

      if (authUserId) {
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          void upsertCloudLessonProgress(supabase, authUserId, targetRecord);
        }
      }
    },
    [authUserId]
  );

  const completeLessonSession = useCallback(
    (params: {
      lessonId: string;
      correctCount: number;
      totalQuestions: number;
      isPracticeSession?: boolean;
    }): CompleteLessonOutcome => {
      const currentSnap = stateRef.current;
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

      const existingProgress = currentSnap.progressList.find(
        (p) => p.lessonId === params.lessonId
      );
      const isFirstCompletion = existingProgress?.status !== "completed";

      const todayIso = getLocalIsoDate();
      const streakResult = updateStreak({
        currentStreak: currentSnap.profile.currentStreak,
        longestStreak: currentSnap.profile.longestStreak,
        lastActivityDate: currentSnap.profile.lastActivityDate,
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
      const bestScorePercent = Math.max(
        existingProgress?.bestScorePercent ?? 0,
        accuracyPercent
      );
      const passed = bestScorePercent >= MIN_PASSING_SCORE_PERCENT;
      const nextStatus = passed ? "completed" : "in_progress";

      const nextRecord: UserLessonProgress = existingProgress
        ? {
            ...existingProgress,
            status: nextStatus,
            crowns: Math.max(existingProgress.crowns, crownsEarned),
            bestScorePercent,
            attemptsCount: existingProgress.attemptsCount + 1,
            completedAt: passed
              ? existingProgress.completedAt ?? nowIso
              : null,
            updatedAt: nowIso,
          }
        : {
            id: `prog-${params.lessonId}`,
            userId: authUserId ?? currentSnap.profile.id,
            lessonId: params.lessonId,
            status: nextStatus,
            crowns: crownsEarned,
            bestScorePercent,
            attemptsCount: 1,
            completedAt: passed ? nowIso : null,
            updatedAt: nowIso,
          };

      const nextProfile: UserProfile = {
        ...currentSnap.profile,
        totalXp: currentSnap.profile.totalXp + totalXpEarned,
        currentStreak: streakResult.currentStreak,
        longestStreak: streakResult.longestStreak,
        lastActivityDate: streakResult.lastActivityDate,
        updatedAt: nowIso,
      };

      setState((prev) => ({
        ...prev,
        profile: nextProfile,
        progressList: [
          ...prev.progressList.filter((p) => p.lessonId !== params.lessonId),
          nextRecord,
        ],
      }));

      if (passed) {
        setJustCompletedLessonId(params.lessonId);
        try {
          window.sessionStorage.setItem(JUST_COMPLETED_KEY, params.lessonId);
        } catch {
          // Ignorar
        }
      }

      if (authUserId) {
        const supabase = getSupabaseBrowserClient();
        if (supabase) {
          setSyncStatus("syncing");
          void Promise.all([
            upsertCloudProfile(supabase, { ...nextProfile, id: authUserId }),
            upsertCloudLessonProgress(supabase, authUserId, nextRecord),
          ])
            .then(() => setSyncStatus("synced"))
            .catch(() => setSyncStatus("guest"));
        }
      }

      return {
        xpBreakdown: baseBreakdown,
        totalXpEarned,
        crownsEarned,
        streakIncremented: streakResult.wasIncremented,
        newStreak: streakResult.currentStreak,
        passed,
        requiredScorePercent: MIN_PASSING_SCORE_PERCENT,
      };
    },
    [authUserId]
  );

  const signOutUser = useCallback(async () => {
    const supabase = getSupabaseBrowserClient();
    if (supabase) {
      await supabase.auth.signOut();
    }
    setAuthUserId(null);
    setAuthEmail(null);
    setSyncStatus(cloudConfigured ? "guest" : "unconfigured");
    const fresh = createDefaultState();
    setState(fresh);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
      window.sessionStorage.removeItem(JUST_COMPLETED_KEY);
    } catch {
      // Ignorar
    }
  }, [cloudConfigured]);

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
      isCloudConfigured: cloudConfigured,
      authUserId,
      authEmail,
      syncStatus,
      profile: state.profile,
      studentLevel,
      practiceMode: state.practiceMode,
      progressList: state.progressList,
      mistakes: state.mistakes,
      pendingMistakesCount,
      activeSubjectId,
      justCompletedLessonId,
      clearJustCompletedLesson,
      syncNow,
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
      signOutUser,
      resetDemoProgress,
    }),
    [
      hydrated,
      cloudConfigured,
      authUserId,
      authEmail,
      syncStatus,
      state.profile,
      studentLevel,
      state.practiceMode,
      state.progressList,
      state.mistakes,
      pendingMistakesCount,
      activeSubjectId,
      justCompletedLessonId,
      clearJustCompletedLesson,
      syncNow,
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
      signOutUser,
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
  const question = getCatalogQuestionById(questionId);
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
