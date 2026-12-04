"use client";

import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  AcademicLevelSlug,
  LessonStatus,
  UserLessonProgress,
  UserMistake,
  UserProfile,
} from "@/types/edulingo";

interface UserProfileRow {
  id: string;
  display_name: string;
  avatar_url: string | null;
  active_level_slug: AcademicLevelSlug;
  total_xp: number;
  current_streak: number;
  longest_streak: number;
  hearts: number;
  max_hearts: number;
  last_activity_date: string | null;
  created_at: string;
  updated_at: string;
}

interface UserLessonProgressRow {
  id: string;
  user_id: string;
  lesson_id: string;
  status: LessonStatus;
  crowns: number;
  best_score_percent: number;
  attempts_count: number;
  completed_at: string | null;
  updated_at: string;
}

interface UserMistakeRow {
  id: string;
  user_id: string;
  question_id: string;
  lesson_id: string;
  mistake_count: number;
  mastery_box: 1 | 2 | 3 | 4 | 5;
  next_review_at: string;
  last_mistake_at: string;
  resolved: boolean;
}

export interface CloudStudentBundle {
  profile: UserProfile | null;
  progressList: UserLessonProgress[];
  mistakes: UserMistake[];
}

function mapRowToProfile(row: UserProfileRow): UserProfile {
  return {
    id: row.id,
    displayName: row.display_name,
    avatarUrl: row.avatar_url,
    activeLevelSlug: row.active_level_slug,
    totalXp: row.total_xp,
    currentStreak: row.current_streak,
    longestStreak: row.longest_streak,
    hearts: row.hearts,
    maxHearts: row.max_hearts,
    lastActivityDate: row.last_activity_date,
    createdAt: row.created_at,
    updatedAt: row.updated_at,
  };
}

function mapRowToProgress(row: UserLessonProgressRow): UserLessonProgress {
  return {
    id: row.id,
    userId: row.user_id,
    lessonId: row.lesson_id,
    status: row.status,
    crowns: row.crowns,
    bestScorePercent: row.best_score_percent,
    attemptsCount: row.attempts_count,
    completedAt: row.completed_at,
    updatedAt: row.updated_at,
  };
}

function mapRowToMistake(row: UserMistakeRow): UserMistake {
  return {
    id: row.id,
    userId: row.user_id,
    questionId: row.question_id,
    lessonId: row.lesson_id,
    mistakeCount: row.mistake_count,
    masteryBox: row.mastery_box,
    nextReviewAt: row.next_review_at,
    lastMistakeAt: row.last_mistake_at,
    resolved: row.resolved,
  };
}

/**
 * Descarga el estado completo del estudiante autenticado desde Supabase PostgreSQL (con RLS).
 */
export async function fetchCloudStudentBundle(
  supabase: SupabaseClient,
  userId: string
): Promise<CloudStudentBundle> {
  const [profileRes, progressRes, mistakesRes] = await Promise.all([
    supabase
      .from("user_profiles")
      .select("*")
      .eq("id", userId)
      .maybeSingle<UserProfileRow>(),
    supabase
      .from("user_lesson_progress")
      .select("*")
      .eq("user_id", userId)
      .returns<UserLessonProgressRow[]>(),
    supabase
      .from("user_mistakes")
      .select("*")
      .eq("user_id", userId)
      .returns<UserMistakeRow[]>(),
  ]);

  return {
    profile: profileRes.data ? mapRowToProfile(profileRes.data) : null,
    progressList: Array.isArray(progressRes.data)
      ? progressRes.data.map(mapRowToProgress)
      : [],
    mistakes: Array.isArray(mistakesRes.data)
      ? mistakesRes.data.map(mapRowToMistake)
      : [],
  };
}

/**
 * Sincroniza el perfil del alumno en `public.user_profiles`.
 */
export async function upsertCloudProfile(
  supabase: SupabaseClient,
  profile: UserProfile
): Promise<void> {
  const { error } = await supabase.from("user_profiles").upsert(
    {
      id: profile.id,
      display_name: profile.displayName,
      avatar_url: profile.avatarUrl,
      active_level_slug: profile.activeLevelSlug,
      total_xp: profile.totalXp,
      current_streak: profile.currentStreak,
      longest_streak: profile.longestStreak,
      hearts: profile.hearts,
      max_hearts: profile.maxHearts,
      last_activity_date: profile.lastActivityDate,
    },
    { onConflict: "id" }
  );
  if (error) {
    throw new Error(`Error al sincronizar perfil: ${error.message}`);
  }
}

/**
 * Sincroniza el progreso de una micro-lección en `public.user_lesson_progress`.
 */
export async function upsertCloudLessonProgress(
  supabase: SupabaseClient,
  userId: string,
  record: UserLessonProgress
): Promise<void> {
  const { error } = await supabase.from("user_lesson_progress").upsert(
    {
      user_id: userId,
      lesson_id: record.lessonId,
      status: record.status,
      crowns: record.crowns,
      best_score_percent: record.bestScorePercent,
      attempts_count: record.attemptsCount,
      completed_at: record.completedAt,
    },
    { onConflict: "user_id,lesson_id" }
  );
  if (error) {
    throw new Error(`Error al sincronizar lección: ${error.message}`);
  }
}

/**
 * Sincroniza un registro de error Leitner en `public.user_mistakes`.
 */
export async function upsertCloudMistake(
  supabase: SupabaseClient,
  userId: string,
  mistake: UserMistake
): Promise<void> {
  const { error } = await supabase.from("user_mistakes").upsert(
    {
      user_id: userId,
      question_id: mistake.questionId,
      lesson_id: mistake.lessonId,
      mistake_count: mistake.mistakeCount,
      mastery_box: mistake.masteryBox,
      next_review_at: mistake.nextReviewAt,
      last_mistake_at: mistake.lastMistakeAt,
      resolved: mistake.resolved,
    },
    { onConflict: "user_id,question_id" }
  );
  if (error) {
    throw new Error(`Error al sincronizar error Leitner: ${error.message}`);
  }
}

/**
 * Fusiona inteligentemente el avance logrado como invitado local con el perfil en la nube
 * para evitar pérdida de XP o lecciones completadas al iniciar sesión.
 */
export function mergeLocalAndCloudBundle(params: {
  userId: string;
  emailOrName: string;
  localProfile: UserProfile;
  localProgress: readonly UserLessonProgress[];
  localMistakes: readonly UserMistake[];
  cloud: CloudStudentBundle;
}): {
  mergedProfile: UserProfile;
  mergedProgress: UserLessonProgress[];
  mergedMistakes: UserMistake[];
} {
  const nowIso = new Date().toISOString();
  const cProf = params.cloud.profile;

  const mergedProfile: UserProfile = {
    id: params.userId,
    displayName:
      cProf && cProf.displayName !== "Estudiante EDULINGO"
        ? cProf.displayName
        : params.emailOrName || params.localProfile.displayName,
    avatarUrl: cProf?.avatarUrl ?? params.localProfile.avatarUrl,
    activeLevelSlug:
      cProf?.activeLevelSlug ?? params.localProfile.activeLevelSlug,
    totalXp: Math.max(cProf?.totalXp ?? 0, params.localProfile.totalXp),
    currentStreak: Math.max(
      cProf?.currentStreak ?? 0,
      params.localProfile.currentStreak
    ),
    longestStreak: Math.max(
      cProf?.longestStreak ?? 0,
      params.localProfile.longestStreak
    ),
    hearts: cProf?.hearts ?? params.localProfile.hearts,
    maxHearts: cProf?.maxHearts ?? params.localProfile.maxHearts,
    lastActivityDate:
      cProf?.lastActivityDate ?? params.localProfile.lastActivityDate,
    createdAt: cProf?.createdAt ?? params.localProfile.createdAt,
    updatedAt: nowIso,
  };

  const progressMap = new Map<string, UserLessonProgress>();
  for (const item of params.localProgress) {
    progressMap.set(item.lessonId, { ...item, userId: params.userId });
  }
  for (const cloudItem of params.cloud.progressList) {
    const existing = progressMap.get(cloudItem.lessonId);
    if (!existing) {
      progressMap.set(cloudItem.lessonId, cloudItem);
    } else {
      const isCompleted =
        existing.status === "completed" || cloudItem.status === "completed";
      progressMap.set(cloudItem.lessonId, {
        ...cloudItem,
        status: isCompleted ? "completed" : cloudItem.status,
        crowns: Math.max(existing.crowns, cloudItem.crowns),
        bestScorePercent: Math.max(
          existing.bestScorePercent,
          cloudItem.bestScorePercent
        ),
        attemptsCount: Math.max(
          existing.attemptsCount,
          cloudItem.attemptsCount
        ),
        completedAt: cloudItem.completedAt ?? existing.completedAt,
      });
    }
  }

  const mistakeMap = new Map<string, UserMistake>();
  for (const m of params.localMistakes) {
    mistakeMap.set(m.questionId, { ...m, userId: params.userId });
  }
  for (const cm of params.cloud.mistakes) {
    const existing = mistakeMap.get(cm.questionId);
    if (!existing) {
      mistakeMap.set(cm.questionId, cm);
    } else {
      mistakeMap.set(cm.questionId, {
        ...cm,
        masteryBox: Math.max(existing.masteryBox, cm.masteryBox) as
          | 1
          | 2
          | 3
          | 4
          | 5,
        mistakeCount: Math.max(existing.mistakeCount, cm.mistakeCount),
        resolved: existing.resolved || cm.resolved,
      });
    }
  }

  return {
    mergedProfile,
    mergedProgress: Array.from(progressMap.values()),
    mergedMistakes: Array.from(mistakeMap.values()),
  };
}
