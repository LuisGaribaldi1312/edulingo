import Link from "next/link";
import { LessonPlayer } from "@/components/lesson/LessonPlayer";
import {
  SEED_LESSONS,
  SEED_QUESTIONS,
  SEED_SUBJECTS,
  SEED_UNITS,
} from "@/data/seed";

interface LessonPageProps {
  params: Promise<{
    lessonId: string;
  }>;
}

export default async function LessonPage({ params }: LessonPageProps) {
  const { lessonId } = await params;
  const lesson = SEED_LESSONS.find((l) => l.id === lessonId);

  if (!lesson) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-6 text-center">
        <h1 className="text-2xl font-black text-slate-900">
          Lección no encontrada
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Verifica el enlace o selecciona una lección disponible desde tu ruta.
        </p>
        <Link href="/" className="btn-duo-primary mt-5">
          Volver a la Ruta de Aprendizaje
        </Link>
      </div>
    );
  }

  const unit = SEED_UNITS.find((u) => u.id === lesson.unitId);
  const subject = unit
    ? SEED_SUBJECTS.find((s) => s.id === unit.subjectId)
    : undefined;

  const lessonQuestions = SEED_QUESTIONS.filter(
    (q) => q.lessonId === lesson.id
  ).sort((a, b) => a.orderIndex - b.orderIndex);

  return (
    <LessonPlayer
      lesson={lesson}
      subject={subject}
      questions={lessonQuestions}
    />
  );
}
