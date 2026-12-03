import type {
  AcademicLevel,
  Lesson,
  Question,
  Subject,
  Unit,
} from "@/types/edulingo";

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
];
