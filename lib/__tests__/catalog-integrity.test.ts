import { describe, expect, it } from "vitest";
import {
  getAllCatalogQuestions,
  getQuestionsForSubject,
  SEED_LESSONS,
  SEED_LEVELS,
  SEED_SUBJECTS,
  SEED_UNITS,
} from "@/data/seed";
import { gradeQuestion } from "@/lib/grading";

describe("Integridad del Catálogo Multi-Nivel (200 materias · 8,000 ejercicios)", () => {
  it("contiene exactamente 40 materias por nivel y 40 por cada carrera universitaria", () => {
    expect(SEED_LEVELS).toHaveLength(4);
    expect(SEED_SUBJECTS).toHaveLength(200);
    expect(SEED_UNITS).toHaveLength(200);
    expect(SEED_LESSONS).toHaveLength(800);

    expect(
      SEED_SUBJECTS.filter((s) => s.levelSlug === "primaria")
    ).toHaveLength(40);
    expect(
      SEED_SUBJECTS.filter((s) => s.levelSlug === "secundaria")
    ).toHaveLength(40);
    expect(
      SEED_SUBJECTS.filter((s) => s.levelSlug === "preparatoria")
    ).toHaveLength(40);
    expect(
      SEED_SUBJECTS.filter(
        (s) =>
          s.levelSlug === "universidad" &&
          s.careerSlug === "ingenieria-computacion"
      )
    ).toHaveLength(40);
    expect(
      SEED_SUBJECTS.filter(
        (s) =>
          s.levelSlug === "universidad" &&
          s.careerSlug === "administracion-empresas"
      )
    ).toHaveLength(40);
  });

  it("genera exactamente 40 ejercicios por cada una de las 200 materias (8,000 únicos) evaluables por gradeQuestion", () => {
    for (const subject of SEED_SUBJECTS) {
      const qs = getQuestionsForSubject(subject.id);
      expect(qs).toHaveLength(40);
    }

    const allQuestions = getAllCatalogQuestions();
    expect(allQuestions).toHaveLength(8000);

    const uniqueIds = new Set(allQuestions.map((q) => q.id));
    expect(uniqueIds.size).toBe(8000);

    // Verifica que gradeQuestion evalúa correctamente una muestra de los 4 formatos
    const sampleLessonQuestions = getQuestionsForSubject(SEED_SUBJECTS[0]!.id);
    const mc = sampleLessonQuestions.find(
      (q) => q.exerciseType === "multiple_choice"
    )!;
    expect(
      gradeQuestion(mc, {
        type: "multiple_choice",
        selectedOptionId: mc.answerKey.correctOptionId,
      }).isCorrect
    ).toBe(true);

    const fb = sampleLessonQuestions.find(
      (q) => q.exerciseType === "fill_blank"
    )!;
    expect(
      gradeQuestion(fb, {
        type: "fill_blank",
        value: fb.answerKey.acceptedValues[0]!,
      }).isCorrect
    ).toBe(true);

    const tf = sampleLessonQuestions.find(
      (q) => q.exerciseType === "true_false"
    )!;
    expect(
      gradeQuestion(tf, {
        type: "true_false",
        value: tf.answerKey.isTrue,
      }).isCorrect
    ).toBe(true);

    const ord = sampleLessonQuestions.find(
      (q) => q.exerciseType === "ordering"
    )!;
    expect(
      gradeQuestion(ord, {
        type: "ordering",
        orderedItemIds: ord.answerKey.correctOrderIds,
      }).isCorrect
    ).toBe(true);
  });

  it("verifica redacción limpia, sin espacios dobles ni plantillas rotas en los 8,000 ejercicios", () => {
    const allQuestions = getAllCatalogQuestions();
    for (const q of allQuestions) {
      expect(q.prompt.trim().length).toBeGreaterThanOrEqual(12);
      expect(q.explanation.trim().length).toBeGreaterThanOrEqual(12);
      expect(q.prompt).not.toMatch(/\s{2,}/);
      expect(q.prompt).not.toMatch(/(?<!\.)\.\.(?!\.)/);

      if (q.exerciseType === "multiple_choice") {
        expect(q.payload.options).toHaveLength(4);
        const ids = q.payload.options.map((o) => o.id);
        expect(ids).toContain(q.answerKey.correctOptionId);
        expect(new Set(q.payload.options.map((o) => o.text)).size).toBe(4);
      } else if (q.exerciseType === "fill_blank") {
        expect(q.payload.sentenceTemplate).toContain("{{blank}}");
        expect(q.answerKey.acceptedValues.length).toBeGreaterThanOrEqual(1);
      } else if (q.exerciseType === "ordering") {
        expect(q.payload.items).toHaveLength(4);
        expect(q.answerKey.correctOrderIds).toHaveLength(4);
      }
    }
  });
});
