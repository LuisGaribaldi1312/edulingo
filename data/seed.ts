import type {
  AcademicLevel,
  Lesson,
  Question,
  Subject,
  Unit,
} from "@/types/edulingo";
import {
  EXTRA_LESSONS,
  EXTRA_QUESTIONS,
  EXTRA_SUBJECTS,
  EXTRA_UNITS,
} from "./seed-expansion";

export const SEED_LEVELS: AcademicLevel[] = [
  {
    id: "11111111-1111-4111-8111-111111111101",
    slug: "primaria",
    name: "Primaria",
    description:
      "Bases sólidas con lenguaje visual claro, ejemplos cotidianos y refuerzo positivo constante.",
    ageRange: "6 a 12 años",
    xpMultiplier: 1.0,
    accentColor: "#10b981",
    orderIndex: 1,
  },
  {
    id: "11111111-1111-4111-8111-111111111102",
    slug: "secundaria",
    name: "Secundaria",
    description:
      "Pensamiento lógico intermedio, pre-álgebra paso a paso, ciencias experimentales e historia.",
    ageRange: "12 a 15 años",
    xpMultiplier: 1.25,
    accentColor: "#0ea5e9",
    orderIndex: 2,
  },
  {
    id: "11111111-1111-4111-8111-111111111103",
    slug: "preparatoria",
    name: "Preparatoria",
    description:
      "Dominio analítico en física, álgebra simbólica, argumentación crítica y preparación preuniversitaria.",
    ageRange: "15 a 18 años",
    xpMultiplier: 1.5,
    accentColor: "#8b5cf6",
    orderIndex: 3,
  },
  {
    id: "11111111-1111-4111-8111-111111111104",
    slug: "universidad",
    name: "Universidad",
    description:
      "Rigor técnico y profesional en ingeniería de software, algoritmos, finanzas aplicadas y casos reales.",
    ageRange: "Educación Superior",
    xpMultiplier: 2.0,
    accentColor: "#f59e0b",
    orderIndex: 4,
  },
];

export const SEED_SUBJECTS: Subject[] = [
  {
    id: "22222222-2222-4222-8222-222222222201",
    levelId: "11111111-1111-4111-8111-111111111101",
    levelSlug: "primaria",
    slug: "primaria-matematicas-fracciones",
    name: "Matemáticas Visuales",
    description:
      "Comprende fracciones, sumas rápidas y proporciones usando objetos cotidianos.",
    iconName: "PieChart",
    colorHex: "#10b981",
    orderIndex: 1,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222202",
    levelId: "11111111-1111-4111-8111-111111111102",
    levelSlug: "secundaria",
    slug: "secundaria-prealgebra-logica",
    name: "Pre-Álgebra y Lógica",
    description:
      "Domina la jerarquía de operaciones y despeja ecuaciones lineales manteniendo el equilibrio.",
    iconName: "Calculator",
    colorHex: "#0ea5e9",
    orderIndex: 1,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222203",
    levelId: "11111111-1111-4111-8111-111111111103",
    levelSlug: "preparatoria",
    slug: "preparatoria-fisica-clasica",
    name: "Física: Dinámica y Movimiento",
    description:
      "Aplica las Leyes de Newton, unidades del Sistema Internacional y modelado cinemático.",
    iconName: "Atom",
    colorHex: "#8b5cf6",
    orderIndex: 1,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222204",
    levelId: "11111111-1111-4111-8111-111111111104",
    levelSlug: "universidad",
    slug: "universidad-algoritmos-complejidad",
    name: "Algoritmos y Estructuras de Datos",
    description:
      "Evalúa complejidad asintótica Big-O, búsqueda binaria y optimización con tablas hash.",
    iconName: "Code2",
    colorHex: "#f59e0b",
    orderIndex: 1,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222205",
    levelId: "11111111-1111-4111-8111-111111111101",
    levelSlug: "primaria",
    slug: "primaria-ciencias-ciclo-agua",
    name: "Exploradores de la Naturaleza",
    description:
      "Descubre el ciclo del agua, los estados de la materia y los ecosistemas vivos.",
    iconName: "Leaf",
    colorHex: "#14b8a6",
    orderIndex: 2,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222206",
    levelId: "11111111-1111-4111-8111-111111111102",
    levelSlug: "secundaria",
    slug: "secundaria-historia-moderna",
    name: "Historia en Conexión",
    description:
      "Comprende las causas tecnológicas y sociales de la Revolución Industrial.",
    iconName: "Globe",
    colorHex: "#3b82f6",
    orderIndex: 2,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222207",
    levelId: "11111111-1111-4111-8111-111111111103",
    levelSlug: "preparatoria",
    slug: "preparatoria-argumentacion-critica",
    name: "Lectura Crítica y Argumentación",
    description:
      "Detecta falacias lógicas, identifica tesis centrales y evalúa evidencias en ensayos.",
    iconName: "PenTool",
    colorHex: "#a855f7",
    orderIndex: 2,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222208",
    levelId: "11111111-1111-4111-8111-111111111104",
    levelSlug: "universidad",
    slug: "universidad-finanzas-van",
    name: "Finanzas e Evaluación de Proyectos",
    description:
      "Calcula el Valor Actual Neto (VAN), tasas de descuento y rentabilidad de inversión.",
    iconName: "TrendingUp",
    colorHex: "#eab308",
    orderIndex: 2,
    isPublished: true,
  },
  ...EXTRA_SUBJECTS,
];

export const SEED_UNITS: Unit[] = [
  {
    id: "33333333-3333-4333-8333-333333333301",
    subjectId: "22222222-2222-4222-8222-222222222201",
    title: "Unidad 1: El Mundo en Partes Iguales",
    description:
      "Identifica numerador y denominador y ordena fracciones de igual base.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333302",
    subjectId: "22222222-2222-4222-8222-222222222202",
    title: "Unidad 1: Jerarquía y Ecuaciones de Primer Grado",
    description:
      "Resuelve expresiones aritméticas compuestas y despeja incógnitas paso a paso.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333303",
    subjectId: "22222222-2222-4222-8222-222222222203",
    title: "Unidad 1: Leyes de Newton e Inercia",
    description:
      "Relaciona fuerza resultante, masa y aceleración en sistemas ideales sin fricción.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333304",
    subjectId: "22222222-2222-4222-8222-222222222204",
    title: "Unidad 1: Análisis Asintótico Big-O",
    description:
      "Compara tasas de crecimiento temporal y espacial para diseñar software escalable.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333305",
    subjectId: "22222222-2222-4222-8222-222222222205",
    title: "Unidad 1: El Viaje del Agua",
    description: "Reconoce las etapas del ciclo hidrológico y sus cambios de estado.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333306",
    subjectId: "22222222-2222-4222-8222-222222222206",
    title: "Unidad 1: La Revolución Industrial",
    description: "Relaciona la máquina de vapor con la transformación urbana y laboral.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333307",
    subjectId: "22222222-2222-4222-8222-222222222207",
    title: "Unidad 1: Estructura Argumentativa y Falacias",
    description: "Distingue premisas sólidas de ataques personales o falsos dilemas.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333308",
    subjectId: "22222222-2222-4222-8222-222222222208",
    title: "Unidad 1: Valor del Dinero en el Tiempo",
    description: "Descuenta flujos futuros y aplica el criterio de decisión del VAN.",
    orderIndex: 1,
  },
  ...EXTRA_UNITS,
];

export const SEED_LESSONS: Lesson[] = [
  // Primaria
  {
    id: "44444444-4444-4444-8444-444444444401",
    unitId: "33333333-3333-4333-8333-333333333301",
    slug: "partes-de-una-pizza",
    title: "Partes de una Pizza",
    objective: "Distinguir numerador y denominador en situaciones visuales.",
    xpReward: 20,
    estimatedMinutes: 3,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444402",
    unitId: "33333333-3333-4333-8333-333333333301",
    slug: "comparando-porciones",
    title: "Comparando Porciones",
    objective: "Ordenar fracciones con denominador común de menor a mayor.",
    xpReward: 25,
    estimatedMinutes: 4,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444401",
  },

  // Secundaria
  {
    id: "44444444-4444-4444-8444-444444444403",
    unitId: "33333333-3333-4333-8333-333333333302",
    slug: "jerarquia-de-operaciones",
    title: "El Orden Sí Importa",
    objective: "Aplicar paréntesis, potencias y multiplicaciones sin errores.",
    xpReward: 25,
    estimatedMinutes: 4,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444404",
    unitId: "33333333-3333-4333-8333-333333333302",
    slug: "despeje-lineal-basico",
    title: "Balanza Algebraica: Despeja X",
    objective: "Resolver ecuaciones de la forma ax + b = c mediante operaciones inversas.",
    xpReward: 30,
    estimatedMinutes: 5,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444403",
  },

  // Preparatoria
  {
    id: "44444444-4444-4444-8444-444444444405",
    unitId: "33333333-3333-4333-8333-333333333303",
    slug: "segunda-ley-de-newton",
    title: "Fuerza, Masa y Aceleración",
    objective: "Calcular aceleraciones y fuerzas netas usando F = m · a.",
    xpReward: 35,
    estimatedMinutes: 5,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444406",
    unitId: "33333333-3333-4333-8333-333333333303",
    slug: "equilibrio-traslacional",
    title: "Inercia y Equilibrio",
    objective: "Analizar el movimiento rectilíneo uniforme cuando la fuerza neta es cero.",
    xpReward: 40,
    estimatedMinutes: 5,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444405",
  },

  // Universidad
  {
    id: "44444444-4444-4444-8444-444444444407",
    unitId: "33333333-3333-4333-8333-333333333304",
    slug: "cotas-asintoticas-big-o",
    title: "Complejidad Big-O en Código Real",
    objective: "Determinar la complejidad temporal de algoritmos iterativos y logarítmicos.",
    xpReward: 45,
    estimatedMinutes: 6,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444408",
    unitId: "33333333-3333-4333-8333-333333333304",
    slug: "tablas-hash-y-colisiones",
    title: "Optimización con Tablas Hash",
    objective: "Reducir búsquedas cuadráticas O(n²) a tiempo lineal promedio O(n).",
    xpReward: 50,
    estimatedMinutes: 6,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444407",
  },
  {
    id: "44444444-4444-4444-8444-444444444409",
    unitId: "33333333-3333-4333-8333-333333333305",
    slug: "el-ciclo-del-agua",
    title: "Del Mar a las Nubes",
    objective: "Ordenar evaporación, condensación y precipitación.",
    xpReward: 20,
    estimatedMinutes: 3,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444410",
    unitId: "33333333-3333-4333-8333-333333333306",
    slug: "vapor-carbon-y-fabricas",
    title: "Vapor, Carbón y Fábricas",
    objective: "Comprender el impacto energético y urbano del siglo XVIII.",
    xpReward: 25,
    estimatedMinutes: 4,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444411",
    unitId: "33333333-3333-4333-8333-333333333307",
    slug: "detector-de-falacias",
    title: "Detector de Falacias",
    objective: "Identificar falacias Ad Hominem y la tesis central de un ensayo.",
    xpReward: 35,
    estimatedMinutes: 4,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444412",
    unitId: "33333333-3333-4333-8333-333333333308",
    slug: "calculo-del-van",
    title: "Valor Actual Neto (VAN)",
    objective: "Evaluar si un proyecto de inversión crea valor financiero.",
    xpReward: 45,
    estimatedMinutes: 6,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  ...EXTRA_LESSONS,
];

export const SEED_QUESTIONS: Question[] = [
  // ================= PRIMARIA =================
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

  // ================= SECUNDARIA =================
  {
    id: "55555555-5555-4555-8555-555555555504",
    lessonId: "44444444-4444-4444-8444-444444444403",
    exerciseType: "multiple_choice",
    prompt: "¿Cuál es el resultado exacto de evaluar 4 + 3 × 5?",
    explanation:
      "Por jerarquía de operaciones, la multiplicación tiene prioridad sobre la suma: 3 × 5 = 15 y luego 4 + 15 = 19.",
    hint: "Multiplica antes de sumar.",
    points: 10,
    orderIndex: 1,
    payload: {
      options: [
        { id: "sec-a", text: "19" },
        { id: "sec-b", text: "35" },
        { id: "sec-c", text: "12" },
        { id: "sec-d", text: "23" },
      ],
    },
    answerKey: {
      correctOptionId: "sec-a",
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555505",
    lessonId: "44444444-4444-4444-8444-444444444403",
    exerciseType: "true_false",
    prompt: "Determina si la siguiente igualdad algebraica y aritmética es verdadera o falsa:",
    explanation:
      "Al estar el signo negativo dentro del paréntesis, se multiplica (-3) × (-3) = +9 por ley de los signos.",
    points: 10,
    orderIndex: 2,
    payload: {
      statement: "El resultado de elevar (-3)² es igual a +9.",
    },
    answerKey: {
      isTrue: true,
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555506",
    lessonId: "44444444-4444-4444-8444-444444444404",
    exerciseType: "fill_blank",
    prompt: "Resuelve la ecuación lineal de primer grado:",
    explanation:
      "Restamos 5 en ambos miembros para obtener 3x = 15 y dividimos entre 3, resultando x = 5.",
    hint: "Pasa el +5 restando al miembro derecho.",
    points: 15,
    orderIndex: 1,
    payload: {
      sentenceTemplate: "Si 3x + 5 = 20, entonces x = {{blank}}.",
      wordBank: ["5", "15", "3", "25"],
      placeholder: "Valor de x",
    },
    answerKey: {
      acceptedValues: ["5"],
      caseSensitive: false,
    },
  },

  // ================= PREPARATORIA =================
  {
    id: "55555555-5555-4555-8555-555555555507",
    lessonId: "44444444-4444-4444-8444-444444444405",
    exerciseType: "fill_blank",
    prompt:
      "Un bloque de 4 kg recibe una fuerza horizontal neta de 24 N sobre una superficie sin fricción. Calcula su aceleración:",
    explanation:
      "De acuerdo con la Segunda Ley de Newton (F = m · a), despejamos a = F / m = 24 N / 4 kg = 6 m/s².",
    hint: "Divide la fuerza neta entre la masa.",
    points: 15,
    orderIndex: 1,
    payload: {
      sentenceTemplate: "La magnitud de la aceleración es {{blank}} m/s².",
      wordBank: ["6", "96", "20", "0.16"],
      placeholder: "Magnitud en m/s²",
    },
    answerKey: {
      acceptedValues: ["6", "6.0"],
      caseSensitive: false,
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555508",
    lessonId: "44444444-4444-4444-8444-444444444405",
    exerciseType: "multiple_choice",
    prompt:
      "Si la fuerza neta sobre un móvil se duplica y su masa se reduce a la mitad, ¿cómo cambia su aceleración?",
    explanation:
      "Sustituyendo a₂ = (2F) / (m/2) = 4 · (F/m), la aceleración se cuadruplica respecto a la aceleración original.",
    points: 20,
    orderIndex: 2,
    payload: {
      options: [
        { id: "prep-1", text: "Se cuadruplica (4a)" },
        { id: "prep-2", text: "Permanece igual (a)" },
        { id: "prep-3", text: "Se duplica (2a)" },
        { id: "prep-4", text: "Se reduce a la mitad (0.5a)" },
      ],
    },
    answerKey: {
      correctOptionId: "prep-1",
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555509",
    lessonId: "44444444-4444-4444-8444-444444444406",
    exerciseType: "true_false",
    prompt: "Evalúa este enunciado fundamental sobre la Primera Ley de Newton:",
    explanation:
      "Una fuerza neta igual a 0 N implica aceleración nula (a = 0), por lo que el objeto puede estar en reposo O desplazándose con velocidad constante en línea recta.",
    points: 15,
    orderIndex: 1,
    payload: {
      statement:
        "Si la suma vectorial de fuerzas sobre una sonda espacial es 0 N, obligatoriamente su velocidad debe ser cero.",
    },
    answerKey: {
      isTrue: false,
    },
  },

  // ================= UNIVERSIDAD =================
  {
    id: "55555555-5555-4555-8555-555555555510",
    lessonId: "44444444-4444-4444-8444-444444444407",
    exerciseType: "multiple_choice",
    prompt:
      "¿Cuál es la complejidad temporal en el peor caso de la Búsqueda Binaria sobre un arreglo ordenado de n elementos?",
    explanation:
      "En cada comparación el algoritmo descarta la mitad del intervalo restante, requiriendo a lo sumo ⌊log₂(n)⌋ + 1 iteraciones, es decir O(log n).",
    points: 20,
    orderIndex: 1,
    payload: {
      options: [
        { id: "uni-1", text: "O(log n)" },
        { id: "uni-2", text: "O(n)" },
        { id: "uni-3", text: "O(n log n)" },
        { id: "uni-4", text: "O(1)" },
      ],
    },
    answerKey: {
      correctOptionId: "uni-1",
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555511",
    lessonId: "44444444-4444-4444-8444-444444444407",
    exerciseType: "ordering",
    prompt:
      "Ordena las siguientes complejidades temporales de la MÁS EFICIENTE a la MENOS EFICIENTE cuando n tiende a infinito:",
    explanation:
      "El crecimiento asintótico cumple estrictamente O(1) < O(log n) < O(n log n) < O(n²) para entradas suficientemente grandes.",
    points: 20,
    orderIndex: 2,
    payload: {
      items: [
        { id: "big-n2", text: "O(n²) — Doble ciclo anidado" },
        { id: "big-1", text: "O(1) — Acceso indexado en memoria" },
        { id: "big-nlogn", text: "O(n log n) — Ordenamiento MergeSort" },
        { id: "big-logn", text: "O(log n) — Búsqueda binaria" },
      ],
    },
    answerKey: {
      correctOrderIds: ["big-1", "big-logn", "big-nlogn", "big-n2"],
    },
  },
  {
    id: "55555555-5555-4555-8555-555555555512",
    lessonId: "44444444-4444-4444-8444-444444444408",
    exerciseType: "true_false",
    prompt: "Analiza el comportamiento teórico de una Tabla Hash frente a colisiones:",
    explanation:
      "O(1) corresponde al caso promedio con dispersión uniforme; si todas las llaves colisionan en el mismo bucket, la búsqueda degenera en O(n).",
    points: 20,
    orderIndex: 1,
    payload: {
      statement:
        "Una tabla hash garantiza tiempo O(1) estricto en el peor caso aunque ocurran colisiones masivas en todas sus llaves.",
    },
    answerKey: {
      isTrue: false,
    },
  },
  // Preguntas adicionales para enriquecer todas las lecciones
  {
    id: "55555555-5555-4555-8555-555555555513",
    lessonId: "44444444-4444-4444-8444-444444444401",
    exerciseType: "true_false",
    prompt: "Piensa en el tamaño de las rebanadas y responde:",
    explanation:
      "Dividir un pastel entre 2 deja porciones cuatro veces más grandes que dividirlo entre 8.",
    points: 10,
    orderIndex: 3,
    payload: {
      statement: "1/2 de un pastel es una porción más grande que 1/8 del mismo pastel.",
    },
    answerKey: { isTrue: true },
  },
  {
    id: "55555555-5555-4555-8555-555555555514",
    lessonId: "44444444-4444-4444-8444-444444444402",
    exerciseType: "multiple_choice",
    prompt: "¿Cuánto suman 2/6 + 3/6?",
    explanation:
      "Con igual denominador (6), sumamos los numeradores (2 + 3 = 5) y conservamos el denominador: 5/6.",
    points: 10,
    orderIndex: 2,
    payload: {
      options: [
        { id: "f-a", text: "5/6" },
        { id: "f-b", text: "5/12" },
        { id: "f-c", text: "6/5" },
        { id: "f-d", text: "1/6" },
      ],
    },
    answerKey: { correctOptionId: "f-a" },
  },
  {
    id: "55555555-5555-4555-8555-555555555515",
    lessonId: "44444444-4444-4444-8444-444444444404",
    exerciseType: "ordering",
    prompt: "Ordena los pasos para despejar la ecuación 2(x - 3) = 10:",
    explanation:
      "Dividimos ambos miembros entre 2 para obtener x - 3 = 5 y finalmente sumamos 3 para hallar x = 8.",
    points: 15,
    orderIndex: 2,
    payload: {
      items: [
        { id: "st-2", text: "Simplificar la igualdad a x - 3 = 5" },
        { id: "st-1", text: "Dividir ambos lados de la ecuación entre 2" },
        { id: "st-3", text: "Sumar 3 en ambos lados para obtener x = 8" },
      ],
    },
    answerKey: { correctOrderIds: ["st-1", "st-2", "st-3"] },
  },
  {
    id: "55555555-5555-4555-8555-555555555516",
    lessonId: "44444444-4444-4444-8444-444444444406",
    exerciseType: "multiple_choice",
    prompt:
      "En el vacío (sin resistencia del aire), se sueltan a la vez una esfera de acero de 5 kg y una pluma desde la misma altura. ¿Cuál llega primero al suelo?",
    explanation:
      "En ausencia de rozamiento con el aire, todos los cuerpos caen con la misma aceleración gravitatoria g ≈ 9.81 m/s².",
    points: 15,
    orderIndex: 2,
    payload: {
      options: [
        { id: "g-1", text: "Ambas llegan exactamente al mismo tiempo" },
        { id: "g-2", text: "La esfera de acero por tener mayor masa" },
        { id: "g-3", text: "La pluma por tener menor inercia" },
      ],
    },
    answerKey: { correctOptionId: "g-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555517",
    lessonId: "44444444-4444-4444-8444-444444444408",
    exerciseType: "multiple_choice",
    prompt:
      "Para resolver Two-Sum (hallar dos elementos que sumen K en un arreglo desordenado) en tiempo O(n), ¿qué estructura auxiliar conviene usar?",
    explanation:
      "Un diccionario Hash almacena cada valor visitado y permite verificar en O(1) promedio si el complemento (K - x) ya apareció.",
    points: 20,
    orderIndex: 2,
    payload: {
      options: [
        { id: "ts-1", text: "Un Hash Map (valor → índice) con O(n) de memoria" },
        { id: "ts-2", text: "Una cola FIFO sin índices" },
        { id: "ts-3", text: "Un doble bucle anidado O(n²)" },
      ],
    },
    answerKey: { correctOptionId: "ts-1" },
  },
  // Segundas materias por nivel
  {
    id: "55555555-5555-4555-8555-555555555518",
    lessonId: "44444444-4444-4444-8444-444444444409",
    exerciseType: "ordering",
    prompt: "Ordena el viaje de una gota de agua desde el océano calentado por el sol:",
    explanation:
      "Primero el agua líquida se evapora, luego se condensa en nubes frías y finalmente cae como precipitación.",
    points: 15,
    orderIndex: 1,
    payload: {
      items: [
        { id: "ag-2", text: "Condensación: el vapor forma gotitas en las nubes" },
        { id: "ag-1", text: "Evaporación: el sol calienta el agua del mar" },
        { id: "ag-3", text: "Precipitación: el agua cae en forma de lluvia" },
      ],
    },
    answerKey: { correctOrderIds: ["ag-1", "ag-2", "ag-3"] },
  },
  {
    id: "55555555-5555-4555-8555-555555555519",
    lessonId: "44444444-4444-4444-8444-444444444409",
    exerciseType: "fill_blank",
    prompt: "Identifica la fórmula química del agua pura (respeta mayúsculas):",
    explanation:
      "Cada molécula de agua está formada por 2 átomos de Hidrógeno (H) y 1 átomo de Oxígeno (O): H2O.",
    points: 10,
    orderIndex: 2,
    payload: {
      sentenceTemplate: "La fórmula química del agua es {{blank}}.",
      wordBank: ["H2O", "CO2", "NaCl", "O2"],
    },
    answerKey: { acceptedValues: ["H2O"], caseSensitive: true },
  },
  {
    id: "55555555-5555-4555-8555-555555555520",
    lessonId: "44444444-4444-4444-8444-444444444410",
    exerciseType: "multiple_choice",
    prompt:
      "¿Qué invención perfeccionada por James Watt impulsó las fábricas textiles y el ferrocarril en el siglo XVIII?",
    explanation:
      "La máquina de vapor alimentada por carbón liberó a la industria de depender exclusivamente de la fuerza hidráulica de los ríos.",
    points: 10,
    orderIndex: 1,
    payload: {
      options: [
        { id: "h-1", text: "La máquina de vapor" },
        { id: "h-2", text: "El reactor nuclear" },
        { id: "h-3", text: "El telégrafo inalámbrico satelital" },
      ],
    },
    answerKey: { correctOptionId: "h-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555521",
    lessonId: "44444444-4444-4444-8444-444444444410",
    exerciseType: "true_false",
    prompt: "Evalúa este cambio demográfico del siglo XIX:",
    explanation:
      "La concentración de fábricas generó un éxodo rural masivo hacia centros industriales urbanos.",
    points: 10,
    orderIndex: 2,
    payload: {
      statement:
        "La Revolución Industrial aceleró el crecimiento de las ciudades mediante la migración campo-ciudad.",
    },
    answerKey: { isTrue: true },
  },
  {
    id: "55555555-5555-4555-8555-555555555522",
    lessonId: "44444444-4444-4444-8444-444444444411",
    exerciseType: "multiple_choice",
    prompt:
      "«No debemos considerar el informe económico de la autora porque habla muy rápido». ¿Qué falacia se comete?",
    explanation:
      "La falacia Ad Hominem descalifica a la persona por un rasgo ajeno en vez de refutar sus argumentos.",
    points: 15,
    orderIndex: 1,
    payload: {
      options: [
        { id: "fal-1", text: "Ad Hominem (ataque contra la persona)" },
        { id: "fal-2", text: "Falsa analogía" },
        { id: "fal-3", text: "Petición de principio" },
      ],
    },
    answerKey: { correctOptionId: "fal-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555523",
    lessonId: "44444444-4444-4444-8444-444444444411",
    exerciseType: "fill_blank",
    prompt: "Completa el término clave de la redacción académica:",
    explanation:
      "La tesis es la postura o afirmación central que un texto argumentativo sostiene con razones y evidencias.",
    points: 15,
    orderIndex: 2,
    payload: {
      sentenceTemplate:
        "La postura central que el autor defiende en un ensayo argumentativo se llama {{blank}}.",
      wordBank: ["tesis", "anécdota", "índice", "glosario"],
    },
    answerKey: { acceptedValues: ["tesis"], caseSensitive: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555524",
    lessonId: "44444444-4444-4444-8444-444444444412",
    exerciseType: "fill_blank",
    prompt:
      "Inviertes 1000 hoy y recibes 1210 dentro de 1 año. Con una tasa de descuento anual del 10% (1.10), calcula el VAN:",
    explanation:
      "El valor presente del flujo es 1210 / 1.10 = 1100. Restando la inversión inicial de 1000 obtenemos VAN = 100.",
    hint: "VAN = -1000 + (1210 / 1.10)",
    points: 20,
    orderIndex: 1,
    payload: {
      sentenceTemplate: "El Valor Actual Neto del proyecto es {{blank}}.",
      wordBank: ["100", "210", "110", "-100"],
    },
    answerKey: { acceptedValues: ["100", "+100"], caseSensitive: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555525",
    lessonId: "44444444-4444-4444-8444-444444444412",
    exerciseType: "true_false",
    prompt: "Analiza la interpretación financiera de un VAN igual a cero:",
    explanation:
      "Un VAN = 0 significa que el proyecto recupera el capital inicial y rinde exactamente la tasa mínima exigida (k).",
    points: 20,
    orderIndex: 2,
    payload: {
      statement:
        "Un proyecto con VAN = 0 destruye valor porque no devuelve siquiera la inversión inicial.",
    },
    answerKey: { isTrue: false },
  },
  ...EXTRA_QUESTIONS,
];
