import type { Question } from "@/types/edulingo";
import {
  CATALOG_LESSONS,
  CATALOG_LEVELS,
  CATALOG_SUBJECTS,
  CATALOG_UNITS,
  getAllCatalogQuestions,
  getCatalogQuestionById,
  getQuestionsForLesson,
  getQuestionsForSubject,
} from "./catalog/builder";

export const SEED_LEVELS = CATALOG_LEVELS;
export const SEED_SUBJECTS = CATALOG_SUBJECTS;
export const SEED_UNITS = CATALOG_UNITS;
export const SEED_LESSONS = CATALOG_LESSONS;

/**
 * Muestra ligera de reactivos base para pruebas unitarias rápidas.
 * Para obtener los 10 ejercicios de cualquier lección o los 40 de cada materia
 * (8,000 en total), usar `getQuestionsForLesson`, `getQuestionsForSubject` o `getAllCatalogQuestions`.
 */
export const SEED_QUESTIONS: Question[] = [
  {
    id: "55555555-5555-4555-8555-555555555501",
    lessonId: "44444444-4444-4444-8444-444444444401",
    exerciseType: "multiple_choice",
    prompt:
      "Si partimos una pizza en 4 rebanadas iguales y comes 1 rebanada, ¿qué fracción comiste?",
    explanation:
      "El denominador (4) representa las partes iguales en que se dividió la pizza y el numerador (1) la rebanada que tomaste: 1/4.",
    hint: "El total de partes iguales siempre va debajo de la línea.",
    points: 10,
    orderIndex: 1,
    payload: {
      options: [
        { id: "opt-1", text: "1/4 (un cuarto)" },
        { id: "opt-2", text: "4/1 (cuatro enteros)" },
        { id: "opt-3", text: "1/2 (un medio)" },
        { id: "opt-4", text: "3/4 (tres cuartos)" },
      ],
    },
    answerKey: {
      correctOptionId: "opt-1",
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555502",
    lessonId: "44444444-4444-4444-8444-444444444401",
    exerciseType: "fill_blank",
    prompt: "Completa el nombre correcto de la parte inferior de una fracción:",
    explanation:
      "El denominador indica en cuántas partes iguales se divide la unidad completa.",
    hint: "Empieza con 'deno...'",
    points: 10,
    orderIndex: 2,
    payload: {
      sentenceTemplate:
        "En la fracción 3/5, el número 5 recibe el nombre de {{blank}}.",
      wordBank: ["denominador", "numerador", "residuo", "producto"],
      placeholder: "Escribe el término",
    },
    answerKey: {
      acceptedValues: ["denominador"],
      caseSensitive: false,
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555503",
    lessonId: "44444444-4444-4444-8444-444444444402",
    exerciseType: "ordering",
    prompt:
      "Ordena estas porciones de chocolate de la MÁS PEQUEÑA a la MÁS GRANDE:",
    explanation:
      "Como todas las fracciones son cuartos (denominador 4), basta ordenar los numeradores: 1/4 < 2/4 < 3/4 < 4/4.",
    points: 15,
    orderIndex: 1,
    payload: {
      items: [
        { id: "p-3", text: "3/4 de barra" },
        { id: "p-1", text: "1/4 de barra" },
        { id: "p-4", text: "4/4 (barra entera)" },
        { id: "p-2", text: "2/4 de barra" },
      ],
    },
    answerKey: {
      correctOrderIds: ["p-1", "p-2", "p-3", "p-4"],
    },
  },
];

export {
  getAllCatalogQuestions,
  getCatalogQuestionById,
  getQuestionsForLesson,
  getQuestionsForSubject,
};
