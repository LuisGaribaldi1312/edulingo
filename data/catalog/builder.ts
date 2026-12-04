import type {
  AcademicLevel,
  AcademicLevelSlug,
  Lesson,
  Question,
  Subject,
  Unit,
} from "@/types/edulingo";
import { PREPARATORIA_BLUEPRINTS } from "./preparatoria";
import { PRIMARIA_BLUEPRINTS } from "./primaria";
import { SECUNDARIA_BLUEPRINTS } from "./secundaria";
import { makeDeterministicUuid, type SubjectBlueprint } from "./types";
import { UNI_ADMINISTRACION_BLUEPRINTS } from "./uni-administracion";
import { UNI_COMPUTACION_BLUEPRINTS } from "./uni-computacion";

export const LEVEL_ID_BY_SLUG: Record<AcademicLevelSlug, string> = {
  primaria: "11111111-1111-4111-8111-111111111101",
  secundaria: "11111111-1111-4111-8111-111111111102",
  preparatoria: "11111111-1111-4111-8111-111111111103",
  universidad: "11111111-1111-4111-8111-111111111104",
};

export const BASE_XP_BY_LEVEL: Record<AcademicLevelSlug, number> = {
  primaria: 20,
  secundaria: 25,
  preparatoria: 35,
  universidad: 45,
};

export const POINTS_BY_LEVEL: Record<AcademicLevelSlug, number> = {
  primaria: 10,
  secundaria: 15,
  preparatoria: 15,
  universidad: 20,
};

/**
 * Mantiene compatibilidad exacta con los UUIDs de las 32 lecciones iniciales
 * ya sembradas en Supabase para los primeros 16 cursos.
 */
const LEGACY_LESSON_IDS_BY_SUBJECT_SLUG: Record<string, readonly [string, string]> = {
  "primaria-matematicas-fracciones": [
    "44444444-4444-4444-8444-444444444401",
    "44444444-4444-4444-8444-444444444402",
  ],
  "secundaria-prealgebra-logica": [
    "44444444-4444-4444-8444-444444444403",
    "44444444-4444-4444-8444-444444444404",
  ],
  "preparatoria-fisica-clasica": [
    "44444444-4444-4444-8444-444444444405",
    "44444444-4444-4444-8444-444444444406",
  ],
  "universidad-algoritmos-complejidad": [
    "44444444-4444-4444-8444-444444444407",
    "44444444-4444-4444-8444-444444444408",
  ],
  "primaria-ciencias-ciclo-agua": [
    "44444444-4444-4444-8444-444444444409",
    "44444444-4444-4444-8444-444444444413",
  ],
  "secundaria-historia-moderna": [
    "44444444-4444-4444-8444-444444444410",
    "44444444-4444-4444-8444-444444444414",
  ],
  "preparatoria-argumentacion-critica": [
    "44444444-4444-4444-8444-444444444411",
    "44444444-4444-4444-8444-444444444415",
  ],
  "universidad-finanzas-van": [
    "44444444-4444-4444-8444-444444444412",
    "44444444-4444-4444-8444-444444444416",
  ],
  "primaria-lenguaje-ortografia": [
    "44444444-4444-4444-8444-444444444417",
    "44444444-4444-4444-8444-444444444418",
  ],
  "primaria-geografia-planeta": [
    "44444444-4444-4444-8444-444444444419",
    "44444444-4444-4444-8444-444444444420",
  ],
  "secundaria-biologia-celular": [
    "44444444-4444-4444-8444-444444444421",
    "44444444-4444-4444-8444-444444444422",
  ],
  "secundaria-ingles-academico": [
    "44444444-4444-4444-8444-444444444423",
    "44444444-4444-4444-8444-444444444424",
  ],
  "preparatoria-quimica-estequiometria": [
    "44444444-4444-4444-8444-444444444425",
    "44444444-4444-4444-8444-444444444426",
  ],
  "preparatoria-calculo-diferencial": [
    "44444444-4444-4444-8444-444444444427",
    "44444444-4444-4444-8444-444444444428",
  ],
  "universidad-bases-datos-sql": [
    "44444444-4444-4444-8444-444444444429",
    "44444444-4444-4444-8444-444444444430",
  ],
  "universidad-probabilidad-ciencia-datos": [
    "44444444-4444-4444-8444-444444444431",
    "44444444-4444-4444-8444-444444444432",
  ],
};

export const ALL_BLUEPRINTS: readonly SubjectBlueprint[] = [
  ...PRIMARIA_BLUEPRINTS.slice(0, 40),
  ...SECUNDARIA_BLUEPRINTS.slice(0, 40),
  ...PREPARATORIA_BLUEPRINTS.slice(0, 40),
  ...UNI_COMPUTACION_BLUEPRINTS.slice(0, 40),
  ...UNI_ADMINISTRACION_BLUEPRINTS.slice(0, 40),
].map((bp, index) => ({
  ...bp,
  code: index + 1,
}));

export const CATALOG_LEVELS: AcademicLevel[] = [
  {
    id: LEVEL_ID_BY_SLUG.primaria,
    slug: "primaria",
    name: "Primaria",
    description:
      "40 materias fundamentales con lenguaje visual claro, ejemplos cotidianos y refuerzo positivo constante.",
    ageRange: "6 a 12 años",
    xpMultiplier: 1.0,
    accentColor: "#10b981",
    orderIndex: 1,
  },
  {
    id: LEVEL_ID_BY_SLUG.secundaria,
    slug: "secundaria",
    name: "Secundaria",
    description:
      "40 materias intermedias de razonamiento lógico, pre-álgebra, ciencias experimentales, historia e idiomas.",
    ageRange: "12 a 15 años",
    xpMultiplier: 1.25,
    accentColor: "#0ea5e9",
    orderIndex: 2,
  },
  {
    id: LEVEL_ID_BY_SLUG.preparatoria,
    slug: "preparatoria",
    name: "Preparatoria",
    description:
      "40 materias preuniversitarias en cálculo, física, química, humanidades, programación y preparación de examen.",
    ageRange: "15 a 18 años",
    xpMultiplier: 1.5,
    accentColor: "#8b5cf6",
    orderIndex: 3,
  },
  {
    id: LEVEL_ID_BY_SLUG.universidad,
    slug: "universidad",
    name: "Universidad",
    description:
      "80 materias profesionales divididas en 2 carreras completas: Ingeniería en Computación (40) y Lic. en Administración de Empresas (40).",
    ageRange: "Educación Superior",
    xpMultiplier: 2.0,
    accentColor: "#f59e0b",
    orderIndex: 4,
  },
];

const blueprintByLessonId = new Map<
  string,
  { blueprint: SubjectBlueprint; lessonSlot: 1 | 2 | 3 | 4 }
>();
const blueprintBySubjectId = new Map<string, SubjectBlueprint>();

export const CATALOG_SUBJECTS: Subject[] = [];
export const CATALOG_UNITS: Unit[] = [];
export const CATALOG_LESSONS: Lesson[] = [];

const perGroupOrderCounter: Record<string, number> = {};

for (const bp of ALL_BLUEPRINTS) {
  const groupKey = `${bp.levelSlug}:${bp.careerSlug ?? "general"}`;
  const nextOrder = (perGroupOrderCounter[groupKey] ?? 0) + 1;
  perGroupOrderCounter[groupKey] = nextOrder;

  const subjectId =
    bp.existingSubjectId ?? makeDeterministicUuid("22222222", 1000 + bp.code);
  const unitId =
    bp.existingUnitId ?? makeDeterministicUuid("33333333", 1000 + bp.code);

  blueprintBySubjectId.set(subjectId, bp);

  CATALOG_SUBJECTS.push({
    id: subjectId,
    levelId: LEVEL_ID_BY_SLUG[bp.levelSlug],
    levelSlug: bp.levelSlug,
    careerSlug: bp.careerSlug,
    careerName: bp.careerName,
    slug: bp.slug,
    name: bp.name,
    description: bp.description,
    iconName: bp.iconName,
    colorHex: bp.colorHex,
    orderIndex: nextOrder,
    isPublished: true,
  });

  CATALOG_UNITS.push({
    id: unitId,
    subjectId,
    title: `Ruta Completa: ${bp.name}`,
    description: `${bp.description} (4 subtemas · 40 ejercicios totales).`,
    orderIndex: 1,
  });

  const legacyPair = LEGACY_LESSON_IDS_BY_SUBJECT_SLUG[bp.slug];
  const lessonIds: readonly [string, string, string, string] = [
    legacyPair ? legacyPair[0] : makeDeterministicUuid("44444444", bp.code * 10 + 1),
    legacyPair ? legacyPair[1] : makeDeterministicUuid("44444444", bp.code * 10 + 2),
    makeDeterministicUuid("44444444", bp.code * 10 + 3),
    makeDeterministicUuid("44444444", bp.code * 10 + 4),
  ];

  const baseXp = BASE_XP_BY_LEVEL[bp.levelSlug];
  const lessonTemplates: readonly {
    slot: 1 | 2 | 3 | 4;
    suffix: string;
    title: string;
    objective: string;
    xp: number;
    mins: number;
  }[] = [
    {
      slot: 1,
      suffix: "fundamentos",
      title: "1. Fundamentos Clave",
      objective: `Domina las definiciones esenciales de ${bp.name} (10 ejercicios).`,
      xp: baseXp,
      mins: 4,
    },
    {
      slot: 2,
      suffix: "precision-conceptual",
      title: "2. Precisión Conceptual",
      objective: `Distingue términos, afirmaciones y ejemplos de ${bp.name} (10 ejercicios).`,
      xp: baseXp + 5,
      mins: 5,
    },
    {
      slot: 3,
      suffix: "casos-aplicados",
      title: "3. Aplicación Práctica",
      objective: `Aplica los conceptos de ${bp.name} en escenarios reales (10 ejercicios).`,
      xp: baseXp + 10,
      mins: 5,
    },
    {
      slot: 4,
      suffix: "reto-dominio",
      title: "4. Reto de Dominio Integral",
      objective: `Demuestra dominio avanzado y detecta errores frecuentes en ${bp.name} (10 ejercicios).`,
      xp: baseXp + 15,
      mins: 6,
    },
  ];

  for (let idx = 0; idx < lessonTemplates.length; idx += 1) {
    const tpl = lessonTemplates[idx]!;
    const lessonId = lessonIds[idx]!;
    const prereqId = idx === 0 ? null : lessonIds[idx - 1]!;

    CATALOG_LESSONS.push({
      id: lessonId,
      unitId,
      slug: `${bp.slug}-${tpl.suffix}`,
      title: tpl.title,
      objective: tpl.objective,
      xpReward: tpl.xp,
      estimatedMinutes: tpl.mins,
      orderIndex: tpl.slot,
      prerequisiteLessonId: prereqId,
    });

    blueprintByLessonId.set(lessonId, { blueprint: bp, lessonSlot: tpl.slot });
  }
}

/**
 * Limpia espacios y punto final de un fragmento de texto para insertarlo
 * con gramática natural dentro de oraciones o opciones.
 */
function stripTrailingPeriod(text: string): string {
  return text.trim().replace(/\.+$/, "");
}

function capitalizeSentence(text: string): string {
  const clean = stripTrailingPeriod(text);
  if (clean.length === 0) return "";
  return clean.charAt(0).toUpperCase() + clean.slice(1);
}

/**
 * Construye exactamente 10 ejercicios claros, concretos y gramaticalmente
 * naturales para cada subtema (4 subtemas × 10 = 40 ejercicios por materia).
 * Cubre los 4 tipos: multiple_choice, fill_blank, true_false y ordering.
 */
function buildTenQuestionsForLesson(
  bp: SubjectBlueprint,
  lessonId: string,
  lessonSlot: 1 | 2 | 3 | 4
): Question[] {
  const concepts = bp.concepts;
  const pts = POINTS_BY_LEVEL[bp.levelSlug];
  const makeQId = (qIndex: number) =>
    makeDeterministicUuid("55555555", bp.code * 100 + lessonSlot * 10 + qIndex);

  const pickDistractorIndices = (targetIdx: number): [number, number, number] => [
    (targetIdx + 2) % concepts.length,
    (targetIdx + 4) % concepts.length,
    (targetIdx + 6) % concepts.length,
  ];

  const questions: Question[] = [];

  if (lessonSlot === 1) {
    // Subtema 1: 5 multiple_choice (definición clara -> término) + 3 fill_blank + 1 true_false + 1 ordering
    for (let i = 0; i < 5; i += 1) {
      const [term, rawDef, rawApp] = concepts[i]!;
      const def = capitalizeSentence(rawDef);
      const app = stripTrailingPeriod(rawApp);
      const [d1, d2, d3] = pickDistractorIndices(i);
      const rawOpts = [
        { id: `o-${i}-0`, text: term },
        { id: `o-${i}-1`, text: concepts[d1]![0] },
        { id: `o-${i}-2`, text: concepts[d2]![0] },
        { id: `o-${i}-3`, text: concepts[d3]![0] },
      ];
      const rot = (bp.code + i) % 4;
      const options = [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
      questions.push({
        id: makeQId(i + 1),
        lessonId,
        exerciseType: "multiple_choice",
        prompt: `En ${bp.name}, ¿a qué término corresponde la siguiente definición? «${def}.»`,
        explanation: `La respuesta correcta es «${term}». Significa: ${stripTrailingPeriod(rawDef)}. Ejemplo: ${app}.`,
        hint: `Pista práctica: se relaciona con ${app}.`,
        points: pts,
        orderIndex: i + 1,
        payload: { options },
        answerKey: { correctOptionId: `o-${i}-0` },
      });
    }

    for (let i = 5; i < 8; i += 1) {
      const [term, rawDef, rawApp] = concepts[i]!;
      const def = stripTrailingPeriod(rawDef);
      const app = stripTrailingPeriod(rawApp);
      const [d1, d2, d3] = pickDistractorIndices(i);
      questions.push({
        id: makeQId(i + 1),
        lessonId,
        exerciseType: "fill_blank",
        prompt: `Completa la ficha de ${bp.name} escribiendo o eligiendo el término correcto:`,
        explanation: `El término correcto es «${term}», cuya definición es: ${def} (ejemplo: ${app}).`,
        hint: `Ejemplo relacionado: ${app}.`,
        points: pts,
        orderIndex: i + 1,
        payload: {
          sentenceTemplate: `En ${bp.name}, el término «{{blank}}» significa: ${def}.`,
          wordBank: [term, concepts[d1]![0], concepts[d2]![0], concepts[d3]![0]].sort(),
          placeholder: "Escribe o elige el término",
        },
        answerKey: { acceptedValues: [term], caseSensitive: false },
      });
    }

    const [t0, rawDef0, rawApp0] = concepts[0]!;
    const def0 = stripTrailingPeriod(rawDef0);
    const app0 = stripTrailingPeriod(rawApp0);
    questions.push({
      id: makeQId(9),
      lessonId,
      exerciseType: "true_false",
      prompt: `Lee con atención y decide si la siguiente afirmación sobre ${bp.name} es verdadera o falsa:`,
      explanation: `Es verdadero: «${t0}» significa ${def0} (por ejemplo: ${app0}).`,
      points: pts,
      orderIndex: 9,
      payload: {
        statement: `En ${bp.name}, el término «${t0}» se define así: ${def0}.`,
      },
      answerKey: { isTrue: true },
    });

    const [s1, s2, s3, s4] = bp.processSteps;
    questions.push({
      id: makeQId(10),
      lessonId,
      exerciseType: "ordering",
      prompt: `Ordena del paso 1 al paso 4 el procedimiento correcto en ${bp.name}:`,
      explanation: `El orden lógico correcto es: 1) ${s1} → 2) ${s2} → 3) ${s3} → 4) ${s4}.`,
      points: pts + 5,
      orderIndex: 10,
      payload: {
        items: [
          { id: "st-3", text: s3 },
          { id: "st-1", text: s1 },
          { id: "st-4", text: s4 },
          { id: "st-2", text: s2 },
        ],
      },
      answerKey: { correctOrderIds: ["st-1", "st-2", "st-3", "st-4"] },
    });

    return questions;
  }

  if (lessonSlot === 2) {
    // Subtema 2: 5 multiple_choice (término -> definición redactada en oración completa) + 3 fill_blank + 2 true_false
    for (let i = 0; i < 5; i += 1) {
      const idx = (i + 3) % concepts.length;
      const [term, rawDef, rawApp] = concepts[idx]!;
      const [d1, d2, d3] = pickDistractorIndices(idx);
      const rawOpts = [
        { id: `o2-${i}-0`, text: `${capitalizeSentence(rawDef)}.` },
        { id: `o2-${i}-1`, text: `${capitalizeSentence(concepts[d1]![1])}.` },
        { id: `o2-${i}-2`, text: `${capitalizeSentence(concepts[d2]![1])}.` },
        { id: `o2-${i}-3`, text: `${capitalizeSentence(concepts[d3]![1])}.` },
      ];
      const rot = (bp.code + i + 1) % 4;
      const options = [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
      questions.push({
        id: makeQId(i + 1),
        lessonId,
        exerciseType: "multiple_choice",
        prompt: `En ${bp.name}, ¿qué opción explica correctamente qué es «${term}»?`,
        explanation: `«${term}» se define así: ${stripTrailingPeriod(rawDef)}. Ejemplo: ${stripTrailingPeriod(rawApp)}.`,
        points: pts,
        orderIndex: i + 1,
        payload: { options },
        answerKey: { correctOptionId: `o2-${i}-0` },
      });
    }

    for (let i = 0; i < 3; i += 1) {
      const [term, rawDef, rawApp] = concepts[i]!;
      const app = stripTrailingPeriod(rawApp);
      const [d1, d2, d3] = pickDistractorIndices(i);
      questions.push({
        id: makeQId(6 + i),
        lessonId,
        exerciseType: "fill_blank",
        prompt: `Lee el ejemplo y completa el nombre del concepto de ${bp.name}:`,
        explanation: `El ejemplo «${app}» corresponde a «${term}» (${stripTrailingPeriod(rawDef)}).`,
        points: pts,
        orderIndex: 6 + i,
        payload: {
          sentenceTemplate: `El ejemplo «${app}» ilustra el concepto de {{blank}}.`,
          wordBank: [term, concepts[d1]![0], concepts[d2]![0], concepts[d3]![0]].sort(),
          placeholder: "Escribe o elige el término",
        },
        answerKey: { acceptedValues: [term], caseSensitive: false },
      });
    }

    const [mythStmt, mythExp] = bp.misconceptions[0]!;
    questions.push({
      id: makeQId(9),
      lessonId,
      exerciseType: "true_false",
      prompt: `Analiza esta idea sobre ${bp.name} e indica si es verdadera o falsa:`,
      explanation: capitalizeSentence(mythExp) + ".",
      points: pts,
      orderIndex: 9,
      payload: { statement: capitalizeSentence(mythStmt) + "." },
      answerKey: { isTrue: false },
    });

    const [t4, rawDef4, rawApp4] = concepts[4]!;
    questions.push({
      id: makeQId(10),
      lessonId,
      exerciseType: "true_false",
      prompt: `Confirma si esta relación de ejemplo y concepto en ${bp.name} es correcta:`,
      explanation: `Es verdadero: «${t4}» significa ${stripTrailingPeriod(rawDef4)}, como en «${stripTrailingPeriod(rawApp4)}».`,
      points: pts,
      orderIndex: 10,
      payload: {
        statement: `El ejemplo «${stripTrailingPeriod(rawApp4)}» corresponde al concepto «${t4}».`,
      },
      answerKey: { isTrue: true },
    });

    return questions;
  }

  if (lessonSlot === 3) {
    // Subtema 3: Casos aplicados (6 multiple_choice claros + 2 fill_blank + 2 true_false)
    for (let i = 0; i < 6; i += 1) {
      const idx = (i + 2) % concepts.length;
      const [term, rawDef, rawApp] = concepts[idx]!;
      const app = stripTrailingPeriod(rawApp);
      const [d1, d2, d3] = pickDistractorIndices(idx);
      const rawOpts = [
        { id: `o3-${i}-0`, text: term },
        { id: `o3-${i}-1`, text: concepts[d1]![0] },
        { id: `o3-${i}-2`, text: concepts[d2]![0] },
        { id: `o3-${i}-3`, text: concepts[d3]![0] },
      ];
      const rot = (bp.code + i + 2) % 4;
      const options = [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
      questions.push({
        id: makeQId(i + 1),
        lessonId,
        exerciseType: "multiple_choice",
        prompt: `Aplicación práctica de ${bp.name}: ¿qué concepto se muestra en el caso «${app}»?`,
        explanation: `Corresponde a «${term}», ya que su significado es: ${stripTrailingPeriod(rawDef)}.`,
        points: pts,
        orderIndex: i + 1,
        payload: { options },
        answerKey: { correctOptionId: `o3-${i}-0` },
      });
    }

    for (let i = 0; i < 2; i += 1) {
      const idx = 3 + i;
      const [term, rawDef, rawApp] = concepts[idx]!;
      const app = stripTrailingPeriod(rawApp);
      const [d1, d2, d3] = pickDistractorIndices(idx);
      questions.push({
        id: makeQId(7 + i),
        lessonId,
        exerciseType: "fill_blank",
        prompt: `Completa la oración aplicando tus conocimientos de ${bp.name}:`,
        explanation: `En «${app}» se aplica «${term}» porque su función es: ${stripTrailingPeriod(rawDef)}.`,
        points: pts,
        orderIndex: 7 + i,
        payload: {
          sentenceTemplate: `Cuando analizamos «${app}» en ${bp.name}, estamos aplicando el concepto de {{blank}}.`,
          wordBank: [term, concepts[d1]![0], concepts[d2]![0], concepts[d3]![0]].sort(),
          placeholder: "Escribe o elige el término",
        },
        answerKey: { acceptedValues: [term], caseSensitive: false },
      });
    }

    const [t6, rawDef6] = concepts[6]!;
    const [t7, rawDef7] = concepts[7]!;
    questions.push({
      id: makeQId(9),
      lessonId,
      exerciseType: "true_false",
      prompt: `Revisa cuidadosamente si la siguiente definición de ${bp.name} es correcta o está intercambiada:`,
      explanation: `Es falso: esa descripción pertenece en realidad a «${t7}» (${stripTrailingPeriod(rawDef7)}), mientras que «${t6}» significa ${stripTrailingPeriod(rawDef6)}.`,
      points: pts,
      orderIndex: 9,
      payload: {
        statement: `En ${bp.name}, «${t6}» significa: ${stripTrailingPeriod(rawDef7)}.`,
      },
      answerKey: { isTrue: false },
    });

    questions.push({
      id: makeQId(10),
      lessonId,
      exerciseType: "true_false",
      prompt: `Verifica si la siguiente descripción de ${bp.name} es verdadera:`,
      explanation: `Es verdadero: «${t7}» significa ${stripTrailingPeriod(rawDef7)}.`,
      points: pts,
      orderIndex: 10,
      payload: {
        statement: `En ${bp.name}, el concepto «${t7}» se define como: ${stripTrailingPeriod(rawDef7)}.`,
      },
      answerKey: { isTrue: true },
    });

    return questions;
  }

  // Subtema 4: Reto de Dominio Integral (4 multiple_choice + 3 fill_blank + 2 true_false + 1 ordering)
  for (let i = 0; i < 4; i += 1) {
    const idx = i * 2;
    const [term, rawDef, rawApp] = concepts[idx]!;
    const app = stripTrailingPeriod(rawApp);
    const [d1, d2, d3] = pickDistractorIndices(idx);
    const rawOpts = [
      { id: `o4-${i}-0`, text: `${term} → ${app}` },
      { id: `o4-${i}-1`, text: `${concepts[d1]![0]} → ${stripTrailingPeriod(concepts[d2]![2])}` },
      { id: `o4-${i}-2`, text: `${concepts[d2]![0]} → ${stripTrailingPeriod(concepts[d3]![2])}` },
      { id: `o4-${i}-3`, text: `${concepts[d3]![0]} → ${stripTrailingPeriod(concepts[d1]![2])}` },
    ];
    const rot = (bp.code + i + 3) % 4;
    const options = [...rawOpts.slice(rot), ...rawOpts.slice(0, rot)];
    questions.push({
      id: makeQId(i + 1),
      lessonId,
      exerciseType: "multiple_choice",
      prompt: `Reto de dominio en ${bp.name}: selecciona el único par «Concepto → Ejemplo» que es correcto:`,
      explanation: `La única relación correcta es «${term} → ${app}», porque «${term}» significa: ${stripTrailingPeriod(rawDef)}.`,
      points: pts + 5,
      orderIndex: i + 1,
      payload: { options },
      answerKey: { correctOptionId: `o4-${i}-0` },
    });
  }

  for (let i = 0; i < 3; i += 1) {
    const idx = 5 + i;
    const [term, rawDef] = concepts[idx]!;
    const def = stripTrailingPeriod(rawDef);
    const [d1, d2, d3] = pickDistractorIndices(idx);
    questions.push({
      id: makeQId(5 + i),
      lessonId,
      exerciseType: "fill_blank",
      prompt: `Reto de precisión en ${bp.name}: completa la ficha con el término exacto:`,
      explanation: `La respuesta correcta es «${term}», que significa: ${def}.`,
      points: pts + 5,
      orderIndex: 5 + i,
      payload: {
        sentenceTemplate: `En ${bp.name}, el concepto {{blank}} corresponde a: ${def}.`,
        wordBank: [term, concepts[d1]![0], concepts[d2]![0], concepts[d3]![0]].sort(),
        placeholder: "Escribe o elige el término",
      },
      answerKey: { acceptedValues: [term], caseSensitive: false },
    });
  }

  const [myth2Stmt, myth2Exp] = bp.misconceptions[1]!;
  questions.push({
    id: makeQId(8),
    lessonId,
    exerciseType: "true_false",
    prompt: `Diagnóstico conceptual en ${bp.name}: decide si esta afirmación es verdadera o falsa:`,
    explanation: capitalizeSentence(myth2Exp) + ".",
    points: pts + 5,
    orderIndex: 8,
    payload: { statement: capitalizeSentence(myth2Stmt) + "." },
    answerKey: { isTrue: false },
  });

  const [t1, rawDef1, rawApp1] = concepts[1]!;
  questions.push({
    id: makeQId(9),
    lessonId,
    exerciseType: "true_false",
    prompt: `Evalúa la validez de esta afirmación final sobre ${bp.name}:`,
    explanation: `Es verdadero: «${t1}» significa ${stripTrailingPeriod(rawDef1)}, como se observa en «${stripTrailingPeriod(rawApp1)}».`,
    points: pts + 5,
    orderIndex: 9,
    payload: {
      statement: `En ${bp.name}, «${t1}» significa «${stripTrailingPeriod(rawDef1)}» y se ilustra con «${stripTrailingPeriod(rawApp1)}».`,
    },
    answerKey: { isTrue: true },
  });

  const [s1, s2, s3, s4] = bp.processSteps;
  questions.push({
    id: makeQId(10),
    lessonId,
    exerciseType: "ordering",
    prompt: `Desafío final de ${bp.name}: ordena del primero al último los 4 pasos del proceso:`,
    explanation: `La secuencia correcta completa es: 1) ${s1} → 2) ${s2} → 3) ${s3} → 4) ${s4}.`,
    points: pts + 5,
    orderIndex: 10,
    payload: {
      items: [
        { id: "fin-4", text: s4 },
        { id: "fin-2", text: s2 },
        { id: "fin-1", text: s1 },
        { id: "fin-3", text: s3 },
      ],
    },
    answerKey: { correctOrderIds: ["fin-1", "fin-2", "fin-3", "fin-4"] },
  });

  return questions;
}

const lessonQuestionsCache = new Map<string, Question[]>();
let questionLookupByIdCache: Map<string, Question> | null = null;

/**
 * Obtiene los 10 ejercicios exactos de una lección (generación perezosa y cacheada).
 */
export function getQuestionsForLesson(lessonId: string): Question[] {
  const cached = lessonQuestionsCache.get(lessonId);
  if (cached) {
    return cached;
  }
  const entry = blueprintByLessonId.get(lessonId);
  if (!entry) {
    return [];
  }
  const built = buildTenQuestionsForLesson(
    entry.blueprint,
    lessonId,
    entry.lessonSlot
  );
  lessonQuestionsCache.set(lessonId, built);
  return built;
}

/**
 * Obtiene los 40 ejercicios exactos de una materia (4 lecciones × 10 ejercicios).
 */
export function getQuestionsForSubject(subjectId: string): Question[] {
  const unit = CATALOG_UNITS.find((u) => u.subjectId === subjectId);
  if (!unit) return [];
  const lessons = CATALOG_LESSONS.filter((l) => l.unitId === unit.id).sort(
    (a, b) => a.orderIndex - b.orderIndex
  );
  return lessons.flatMap((lesson) => getQuestionsForLesson(lesson.id));
}

/**
 * Busca una pregunta específica por su UUID (usado en el centro de repaso Leitner `/review`).
 */
export function getCatalogQuestionById(questionId: string): Question | null {
  if (!questionLookupByIdCache) {
    questionLookupByIdCache = new Map<string, Question>();
    for (const lesson of CATALOG_LESSONS) {
      for (const q of getQuestionsForLesson(lesson.id)) {
        questionLookupByIdCache.set(q.id, q);
      }
    }
  }
  return questionLookupByIdCache.get(questionId) ?? null;
}

/**
 * Devuelve las 8,000 preguntas completas del catálogo (útil para pruebas de integridad y seeding SQL).
 */
export function getAllCatalogQuestions(): Question[] {
  return CATALOG_LESSONS.flatMap((lesson) => getQuestionsForLesson(lesson.id));
}

export function getCatalogBlueprintBySubjectId(
  subjectId: string
): SubjectBlueprint | undefined {
  return blueprintBySubjectId.get(subjectId);
}
