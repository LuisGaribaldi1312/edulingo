import type { Question } from "@/types/edulingo";

/**
 * Respuestas enviadas por el estudiante para los 4 formatos de ejercicio.
 */
export type UserAnswer =
  | {
      type: "multiple_choice";
      selectedOptionId: string;
    }
  | {
      type: "fill_blank";
      value: string;
    }
  | {
      type: "true_false";
      value: boolean;
    }
  | {
      type: "ordering";
      orderedItemIds: string[];
    };

export interface GradeResult {
  isCorrect: boolean;
  explanation: string;
  feedbackTitle: string;
  normalizedUserAnswer: string | string[] | boolean;
}

const POSITIVE_FEEDBACK_TITLES = {
  multiple_choice: "¡Respuesta correcta!",
  fill_blank: "¡Completado con precisión!",
  true_false: "¡Análisis acertado!",
  ordering: "¡Secuencia perfecta!",
} as const;

/**
 * Recorta espacios en los extremos y colapsa espacios múltiples internos en uno solo.
 */
export function normalizeWhitespace(raw: string): string {
  return raw.trim().replace(/\s+/g, " ");
}

/**
 * Elimina tildes agudas y diéresis vocales en español (áéíóúü -> aeiouu)
 * conservando la letra `ñ` y símbolos matemáticos o químicos.
 */
export function stripSpanishAccents(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u0302\u0304-\u036f]/g, "")
    .normalize("NFC");
}

/**
 * Verifica si una cadena representa una fórmula química o notación técnica sensible
 * (por ejemplo `NaCl`, `H2O`, `CO2`, `O(log n)`), evitando suavizar mayúsculas por error
 * cuando el autor marcó sensibilidad o símbolos alfanuméricos mixtos.
 */
function normalizeFillBlankToken(value: string, caseSensitive: boolean): string {
  const collapsed = normalizeWhitespace(value);
  if (caseSensitive) {
    return collapsed;
  }
  return stripSpanishAccents(collapsed.toLowerCase());
}

function extractRawNormalizedAnswer(
  answer: UserAnswer
): string | string[] | boolean {
  switch (answer.type) {
    case "multiple_choice":
      return normalizeWhitespace(answer.selectedOptionId);
    case "fill_blank":
      return normalizeWhitespace(answer.value);
    case "true_false":
      return answer.value;
    case "ordering":
      return answer.orderedItemIds.map((id) => normalizeWhitespace(id));
  }
}

function assertNever(unhandled: never): never {
  throw new Error(`Tipo de ejercicio no soportado: ${String(unhandled)}`);
}

/**
 * Evalúa de forma pura y determinista una pregunta contra la respuesta del usuario.
 * Nunca lanza excepciones ante tipos discordantes o entradas vacías.
 */
export function gradeQuestion(
  question: Question,
  answer: UserAnswer
): GradeResult {
  const fallbackNormalized = extractRawNormalizedAnswer(answer);

  if (question.exerciseType !== answer.type) {
    return {
      isCorrect: false,
      explanation: question.explanation,
      feedbackTitle: "El formato de respuesta no coincide con el ejercicio.",
      normalizedUserAnswer: fallbackNormalized,
    };
  }

  switch (question.exerciseType) {
    case "multiple_choice": {
      if (answer.type !== "multiple_choice") {
        return {
          isCorrect: false,
          explanation: question.explanation,
          feedbackTitle: "Respuesta inválida.",
          normalizedUserAnswer: fallbackNormalized,
        };
      }

      const selectedId = normalizeWhitespace(answer.selectedOptionId);
      if (selectedId.length === 0) {
        return {
          isCorrect: false,
          explanation: question.explanation,
          feedbackTitle: "Selecciona una opción antes de comprobar.",
          normalizedUserAnswer: "",
        };
      }

      const optionExists = question.payload.options.some(
        (opt) => opt.id === selectedId
      );
      const isCorrect =
        optionExists && selectedId === question.answerKey.correctOptionId;

      return {
        isCorrect,
        explanation: question.explanation,
        feedbackTitle: isCorrect
          ? POSITIVE_FEEDBACK_TITLES.multiple_choice
          : "Esa no era la opción correcta.",
        normalizedUserAnswer: selectedId,
      };
    }

    case "fill_blank": {
      if (answer.type !== "fill_blank") {
        return {
          isCorrect: false,
          explanation: question.explanation,
          feedbackTitle: "Respuesta inválida.",
          normalizedUserAnswer: fallbackNormalized,
        };
      }

      const cleanedInput = normalizeWhitespace(answer.value);
      if (cleanedInput.length === 0) {
        return {
          isCorrect: false,
          explanation: question.explanation,
          feedbackTitle: "Completa el espacio en blanco para continuar.",
          normalizedUserAnswer: "",
        };
      }

      const isCaseSensitive = question.answerKey.caseSensitive === true;
      const comparableUserValue = normalizeFillBlankToken(
        cleanedInput,
        isCaseSensitive
      );

      const isCorrect = question.answerKey.acceptedValues.some((accepted) => {
        const cleanedAccepted = normalizeWhitespace(accepted);
        if (cleanedAccepted.length === 0) {
          return false;
        }
        return (
          normalizeFillBlankToken(cleanedAccepted, isCaseSensitive) ===
          comparableUserValue
        );
      });

      return {
        isCorrect,
        explanation: question.explanation,
        feedbackTitle: isCorrect
          ? POSITIVE_FEEDBACK_TITLES.fill_blank
          : "Revisa el término o valor ingresado.",
        normalizedUserAnswer: cleanedInput,
      };
    }

    case "true_false": {
      if (answer.type !== "true_false" || typeof answer.value !== "boolean") {
        return {
          isCorrect: false,
          explanation: question.explanation,
          feedbackTitle: "Selecciona Verdadero o Falso.",
          normalizedUserAnswer: fallbackNormalized,
        };
      }

      const isCorrect = answer.value === question.answerKey.isTrue;

      return {
        isCorrect,
        explanation: question.explanation,
        feedbackTitle: isCorrect
          ? POSITIVE_FEEDBACK_TITLES.true_false
          : "Analicemos por qué el enunciado tiene otro valor de verdad.",
        normalizedUserAnswer: answer.value,
      };
    }

    case "ordering": {
      if (answer.type !== "ordering" || !Array.isArray(answer.orderedItemIds)) {
        return {
          isCorrect: false,
          explanation: question.explanation,
          feedbackTitle: "Ordena todos los elementos antes de validar.",
          normalizedUserAnswer: fallbackNormalized,
        };
      }

      const normalizedIds = answer.orderedItemIds
        .map((id) => normalizeWhitespace(id))
        .filter((id) => id.length > 0);

      const expectedIds = question.answerKey.correctOrderIds;

      if (normalizedIds.length === 0) {
        return {
          isCorrect: false,
          explanation: question.explanation,
          feedbackTitle: "Coloca los pasos en orden para calificar.",
          normalizedUserAnswer: [],
        };
      }

      const isExactLength = normalizedIds.length === expectedIds.length;
      const isExactSequence =
        isExactLength &&
        expectedIds.every(
          (expectedId, index) => normalizedIds[index] === expectedId
        );

      return {
        isCorrect: isExactSequence,
        explanation: question.explanation,
        feedbackTitle: isExactSequence
          ? POSITIVE_FEEDBACK_TITLES.ordering
          : "El orden de los pasos aún no es el correcto.",
        normalizedUserAnswer: normalizedIds,
      };
    }

    default:
      return assertNever(question);
  }
}
