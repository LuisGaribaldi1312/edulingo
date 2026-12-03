import type {
  AcademicLevelId,
  Lesson,
  Level,
  Question,
  Subject,
  Unit,
} from "./curriculum";
import type {
  LessonProgressRecord,
  MistakeReviewItem,
  StudentProfile,
  UserProgress,
} from "./gamification";

/**
 * Contratos de Repositorio desacoplados para facilitar:
 * 1) Desarrollo inmediato y modo invitado sin fricción (In-Memory / LocalStorage)
 * 2) Persistencia real en Supabase PostgreSQL con RLS en Fase 4
 */
export interface CurriculumRepository {
  getLevels(): Promise<Level[]>;
  getSubjectsByLevel(levelId: AcademicLevelId): Promise<Subject[]>;
  getSubjectBySlug(slug: string): Promise<Subject | null>;
  getUnitsBySubject(subjectId: string): Promise<Unit[]>;
  getLessonsBySubject(subjectId: string): Promise<Lesson[]>;
  getLessonById(lessonId: string): Promise<Lesson | null>;
  getQuestionsByLesson(lessonId: string): Promise<Question[]>;
  getQuestionsByIds(questionIds: string[]): Promise<Question[]>;
}

export interface ProgressRepository {
  getUserProgress(userId: string): Promise<UserProgress>;
  saveProfile(profile: StudentProfile): Promise<void>;
  upsertLessonProgress(record: LessonProgressRecord): Promise<void>;
  upsertMistakeItem(item: MistakeReviewItem): Promise<void>;
  recordDailyXp(userId: string, isoDate: string, xpDelta: number): Promise<void>;
}
