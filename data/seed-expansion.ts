import type { Lesson, Question, Subject, Unit } from "@/types/edulingo";

/**
 * Expansión curricular de EDULINGO:
 * +8 materias nuevas (2 adicionales por nivel -> 4 materias por nivel, 16 en total)
 * +20 micro-lecciones encadenadas y +50 reactivos variados en los 4 formatos.
 */

export const EXTRA_SUBJECTS: Subject[] = [
  // ================= PRIMARIA (+2) =================
  {
    id: "22222222-2222-4222-8222-222222222209",
    levelId: "11111111-1111-4111-8111-111111111101",
    levelSlug: "primaria",
    slug: "primaria-lenguaje-ortografia",
    name: "Lenguaje y Ortografía Divertida",
    description:
      "Domina sustantivos, verbos, sílabas tónicas y comprensión de cuentos cortos.",
    iconName: "BookText",
    colorHex: "#059669",
    orderIndex: 3,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222210",
    levelId: "11111111-1111-4111-8111-111111111101",
    levelSlug: "primaria",
    slug: "primaria-geografia-planeta",
    name: "Geografía de Nuestro Planeta",
    description:
      "Explora continentes, océanos, puntos cardinales y estaciones del año.",
    iconName: "Compass",
    colorHex: "#0d9488",
    orderIndex: 4,
    isPublished: true,
  },

  // ================= SECUNDARIA (+2) =================
  {
    id: "22222222-2222-4222-8222-222222222211",
    levelId: "11111111-1111-4111-8111-111111111102",
    levelSlug: "secundaria",
    slug: "secundaria-biologia-celular",
    name: "Biología Celular y Cuerpo Humano",
    description:
      "Comprende organelos celulares, ADN, fotosíntesis y sistemas del cuerpo humano.",
    iconName: "Dna",
    colorHex: "#0284c7",
    orderIndex: 3,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222212",
    levelId: "11111111-1111-4111-8111-111111111102",
    levelSlug: "secundaria",
    slug: "secundaria-ingles-academico",
    name: "Inglés Académico Intermedio",
    description:
      "Practica tiempos verbales, conectores lógicos y lectura práctica en inglés.",
    iconName: "Languages",
    colorHex: "#2563eb",
    orderIndex: 4,
    isPublished: true,
  },

  // ================= PREPARATORIA (+2) =================
  {
    id: "22222222-2222-4222-8222-222222222213",
    levelId: "11111111-1111-4111-8111-111111111103",
    levelSlug: "preparatoria",
    slug: "preparatoria-quimica-estequiometria",
    name: "Química General y Enlaces",
    description:
      "Domina enlaces químicos, escala de pH, reacciones balanceadas y nomenclatura.",
    iconName: "FlaskConical",
    colorHex: "#7c3aed",
    orderIndex: 3,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222214",
    levelId: "11111111-1111-4111-8111-111111111103",
    levelSlug: "preparatoria",
    slug: "preparatoria-calculo-diferencial",
    name: "Cálculo Diferencial y Funciones",
    description:
      "Comprende límites, derivadas polinómicas, pendientes y razones de cambio.",
    iconName: "Sigma",
    colorHex: "#9333ea",
    orderIndex: 4,
    isPublished: true,
  },

  // ================= UNIVERSIDAD (+2) =================
  {
    id: "22222222-2222-4222-8222-222222222215",
    levelId: "11111111-1111-4111-8111-111111111104",
    levelSlug: "universidad",
    slug: "universidad-bases-datos-sql",
    name: "Bases de Datos Relacionales y SQL",
    description:
      "Aplica normalización, propiedades ACID, índices B-Tree y consultas JOIN eficientes.",
    iconName: "Database",
    colorHex: "#d97706",
    orderIndex: 3,
    isPublished: true,
  },
  {
    id: "22222222-2222-4222-8222-222222222216",
    levelId: "11111111-1111-4111-8111-111111111104",
    levelSlug: "universidad",
    slug: "universidad-probabilidad-ciencia-datos",
    name: "Probabilidad y Ciencia de Datos",
    description:
      "Domina el Teorema de Bayes, distribuciones, pruebas de hipótesis y Machine Learning.",
    iconName: "BarChart3",
    colorHex: "#ca8a04",
    orderIndex: 4,
    isPublished: true,
  },
];

export const EXTRA_UNITS: Unit[] = [
  {
    id: "33333333-3333-4333-8333-333333333309",
    subjectId: "22222222-2222-4222-8222-222222222209",
    title: "Unidad 1: Palabras, Acciones y Tildes",
    description:
      "Diferencia sustantivos, adjetivos y verbos, y clasifica palabras agudas y graves.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333310",
    subjectId: "22222222-2222-4222-8222-222222222210",
    title: "Unidad 1: Mapas, Continentes y Océanos",
    description:
      "Ubica los puntos cardinales, los océanos y los grandes continentes de la Tierra.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333311",
    subjectId: "22222222-2222-4222-8222-222222222211",
    title: "Unidad 1: La Célula y los Sistemas Vitales",
    description:
      "Identifica organelos clave como mitocondrias y núcleo, y el recorrido de la sangre.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333312",
    subjectId: "22222222-2222-4222-8222-222222222212",
    title: "Unidad 1: Tiempos Verbales y Conectores",
    description:
      "Construye oraciones precisas en Present Simple, Past Simple y conectores causales.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333313",
    subjectId: "22222222-2222-4222-8222-222222222213",
    title: "Unidad 1: Enlaces Químicos, Ácidos y Bases",
    description:
      "Distingue enlaces iónicos y covalentes, interpreta el pH y balancea ecuaciones.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333314",
    subjectId: "22222222-2222-4222-8222-222222222214",
    title: "Unidad 1: Límites y Derivadas Elementales",
    description:
      "Evalúa límites directos y aplica la regla de la potencia para derivar funciones.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333315",
    subjectId: "22222222-2222-4222-8222-222222222215",
    title: "Unidad 1: Modelado Relacional, SQL y ACID",
    description:
      "Diseña esquemas normalizados, elige JOINs adecuados y entiende transacciones ACID.",
    orderIndex: 1,
  },
  {
    id: "33333333-3333-4333-8333-333333333316",
    subjectId: "22222222-2222-4222-8222-222222222216",
    title: "Unidad 1: Inferencia Bayesiana y Validación ML",
    description:
      "Actualiza probabilidades condicionales y evita fugas de datos y sobreajuste.",
    orderIndex: 1,
  },
];

export const EXTRA_LESSONS: Lesson[] = [
  // Lecciones 2 adicionales para las materias secundarias ya existentes
  {
    id: "44444444-4444-4444-8444-444444444413",
    unitId: "33333333-3333-4333-8333-333333333305",
    slug: "fotosintesis-y-ecosistemas",
    title: "Fotosíntesis y Plantas",
    objective: "Reconocer cómo las plantas producen su alimento con luz solar.",
    xpReward: 25,
    estimatedMinutes: 4,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444409",
  },
  {
    id: "44444444-4444-4444-8444-444444444414",
    unitId: "33333333-3333-4333-8333-333333333306",
    slug: "ilustracion-y-derechos",
    title: "Ilustración y Derechos",
    objective: "Identificar la división de poderes y los derechos ciudadanos.",
    xpReward: 30,
    estimatedMinutes: 4,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444410",
  },
  {
    id: "44444444-4444-4444-8444-444444444415",
    unitId: "33333333-3333-4333-8333-333333333307",
    slug: "estructura-del-ensayo",
    title: "Tesis, Evidencia y Refutación",
    objective: "Ordenar las partes de un ensayo argumentativo sólido.",
    xpReward: 40,
    estimatedMinutes: 5,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444411",
  },
  {
    id: "44444444-4444-4444-8444-444444444416",
    unitId: "33333333-3333-4333-8333-333333333308",
    slug: "tir-y-costo-de-capital",
    title: "TIR, WACC y Riesgo",
    objective: "Comparar la Tasa Interna de Retorno contra el costo de capital.",
    xpReward: 50,
    estimatedMinutes: 6,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444412",
  },

  // Primaria — Lenguaje y Ortografía (2 lecciones)
  {
    id: "44444444-4444-4444-8444-444444444417",
    unitId: "33333333-3333-4333-8333-333333333309",
    slug: "sustantivos-y-verbos",
    title: "Sustantivos y Verbos",
    objective: "Identificar quién realiza la acción y cuál es el verbo en una oración.",
    xpReward: 20,
    estimatedMinutes: 3,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444418",
    unitId: "33333333-3333-4333-8333-333333333309",
    slug: "reglas-de-acentuacion",
    title: "Aventura de las Tildes",
    objective: "Distinguir palabras agudas, graves y esdrújulas cotidianas.",
    xpReward: 25,
    estimatedMinutes: 4,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444417",
  },

  // Primaria — Geografía (2 lecciones)
  {
    id: "44444444-4444-4444-8444-444444444419",
    unitId: "33333333-3333-4333-8333-333333333310",
    slug: "continentes-y-oceanos",
    title: "Continentes y Océanos",
    objective: "Reconocer el océano más grande y la ubicación de los continentes.",
    xpReward: 20,
    estimatedMinutes: 3,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444420",
    unitId: "33333333-3333-4333-8333-333333333310",
    slug: "puntos-cardinales-y-tierra",
    title: "Brújula y Movimientos de la Tierra",
    objective: "Diferenciar rotación (día/noche) de traslación (estaciones).",
    xpReward: 25,
    estimatedMinutes: 4,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444419",
  },

  // Secundaria — Biología (2 lecciones)
  {
    id: "44444444-4444-4444-8444-444444444421",
    unitId: "33333333-3333-4333-8333-333333333311",
    slug: "organelos-celulares",
    title: "La Fábrica Celular",
    objective: "Relacionar núcleo, mitocondria y membrana con su función biológica.",
    xpReward: 25,
    estimatedMinutes: 4,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444422",
    unitId: "33333333-3333-4333-8333-333333333311",
    slug: "sistema-circulatorio-digestivo",
    title: "Sistemas del Cuerpo Humano",
    objective: "Ordenar el recorrido de la digestión y el transporte de oxígeno.",
    xpReward: 30,
    estimatedMinutes: 5,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444421",
  },

  // Secundaria — Inglés (2 lecciones)
  {
    id: "44444444-4444-4444-8444-444444444423",
    unitId: "33333333-3333-4333-8333-333333333312",
    slug: "present-simple-vs-continuous",
    title: "Present Simple vs Continuous",
    objective: "Elegir correctamente entre rutinas habituales y acciones en curso.",
    xpReward: 25,
    estimatedMinutes: 4,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444424",
    unitId: "33333333-3333-4333-8333-333333333312",
    slug: "past-simple-and-connectors",
    title: "Past Simple y Conectores",
    objective: "Usar verbos irregulares frecuentes y conectores because / although.",
    xpReward: 30,
    estimatedMinutes: 4,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444423",
  },

  // Preparatoria — Química (2 lecciones)
  {
    id: "44444444-4444-4444-8444-444444444425",
    unitId: "33333333-3333-4333-8333-333333333313",
    slug: "enlaces-y-formulas-quimicas",
    title: "Enlaces Iónicos y Covalentes",
    objective: "Identificar enlaces químicos y fórmulas estequiométricas exactas.",
    xpReward: 35,
    estimatedMinutes: 5,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444426",
    unitId: "33333333-3333-4333-8333-333333333313",
    slug: "escala-de-ph-y-acidez",
    title: "Escala de pH y Neutralización",
    objective: "Clasificar sustancias ácidas, neutras y básicas en la escala 0–14.",
    xpReward: 40,
    estimatedMinutes: 5,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444425",
  },

  // Preparatoria — Cálculo (2 lecciones)
  {
    id: "44444444-4444-4444-8444-444444444427",
    unitId: "33333333-3333-4333-8333-333333333314",
    slug: "limites-y-continuidad",
    title: "Límites de Funciones",
    objective: "Evaluar límites algebraicos y reconocer indeterminaciones 0/0.",
    xpReward: 35,
    estimatedMinutes: 5,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444428",
    unitId: "33333333-3333-4333-8333-333333333314",
    slug: "regla-de-la-potencia-derivadas",
    title: "Derivadas Básicas",
    objective: "Aplicar d/dx(xⁿ) = n·xⁿ⁻¹ e interpretar la derivada como pendiente.",
    xpReward: 40,
    estimatedMinutes: 5,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444427",
  },

  // Universidad — Bases de Datos SQL (2 lecciones)
  {
    id: "44444444-4444-4444-8444-444444444429",
    unitId: "33333333-3333-4333-8333-333333333315",
    slug: "sql-joins-y-clausulas",
    title: "Consultas SQL y Tipos de JOIN",
    objective: "Dominar el orden lógico de ejecución SQL y INNER vs LEFT JOIN.",
    xpReward: 45,
    estimatedMinutes: 6,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444430",
    unitId: "33333333-3333-4333-8333-333333333315",
    slug: "transacciones-acid-e-indices",
    title: "Propiedades ACID e Índices",
    objective: "Garantizar consistencia transaccional y acelerar consultas con B-Tree.",
    xpReward: 50,
    estimatedMinutes: 6,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444429",
  },

  // Universidad — Probabilidad y Ciencia de Datos (2 lecciones)
  {
    id: "44444444-4444-4444-8444-444444444431",
    unitId: "33333333-3333-4333-8333-333333333316",
    slug: "probabilidad-condicional-bayes",
    title: "Probabilidad Condicional y Bayes",
    objective: "Calcular probabilidades condicionales e interpretar falsos positivos.",
    xpReward: 45,
    estimatedMinutes: 6,
    orderIndex: 1,
    prerequisiteLessonId: null,
  },
  {
    id: "44444444-4444-4444-8444-444444444432",
    unitId: "33333333-3333-4333-8333-333333333316",
    slug: "overfitting-y-validacion-ml",
    title: "Sobreajuste y Validación en ML",
    objective: "Distinguir sesgo vs varianza y ordenar un flujo de entrenamiento limpio.",
    xpReward: 50,
    estimatedMinutes: 6,
    orderIndex: 2,
    prerequisiteLessonId: "44444444-4444-4444-8444-444444444431",
  },
];

export const EXTRA_QUESTIONS: Question[] = [
  // --- Lecciones 2 adicionales de materias existentes (4413..4416) ---
  {
    id: "55555555-5555-4555-8555-555555555526",
    lessonId: "44444444-4444-4444-8444-444444444413",
    exerciseType: "multiple_choice",
    prompt:
      "¿Qué gas absorben las plantas durante la fotosíntesis para fabricar su alimento?",
    explanation:
      "Las plantas absorben dióxido de carbono (CO2), agua y luz solar para producir glucosa y liberar oxígeno.",
    points: 10,
    orderIndex: 1,
    payload: {
      options: [
        { id: "fot-1", text: "Dióxido de carbono (CO2)" },
        { id: "fot-2", text: "Helio" },
        { id: "fot-3", text: "Gas neón" },
      ],
    },
    answerKey: { correctOptionId: "fot-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555527",
    lessonId: "44444444-4444-4444-8444-444444444413",
    exerciseType: "fill_blank",
    prompt: "Completa el nombre del pigmento verde que captura la luz del sol en las hojas:",
    explanation:
      "La clorofila da el color verde a las plantas y absorbe la energía luminosa necesaria para la fotosíntesis.",
    points: 10,
    orderIndex: 2,
    payload: {
      sentenceTemplate: "El pigmento verde de las hojas se llama {{blank}}.",
      wordBank: ["clorofila", "hemoglobina", "melanina", "calcio"],
    },
    answerKey: { acceptedValues: ["clorofila"], caseSensitive: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555528",
    lessonId: "44444444-4444-4444-8444-444444444414",
    exerciseType: "multiple_choice",
    prompt:
      "¿Qué pensador de la Ilustración propuso la división del Estado en poderes Ejecutivo, Legislativo y Judicial?",
    explanation:
      "Montesquieu formuló la separación de poderes en 'El espíritu de las leyes' (1748) para evitar el absolutismo.",
    points: 15,
    orderIndex: 1,
    payload: {
      options: [
        { id: "il-1", text: "Montesquieu" },
        { id: "il-2", text: "Julio César" },
        { id: "il-3", text: "Marco Polo" },
      ],
    },
    answerKey: { correctOptionId: "il-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555529",
    lessonId: "44444444-4444-4444-8444-444444444414",
    exerciseType: "true_false",
    prompt: "Evalúa esta idea central de la Ilustración del siglo XVIII:",
    explanation:
      "La Ilustración defendió la razón, el método científico y la soberanía popular frente al derecho divino de los reyes.",
    points: 10,
    orderIndex: 2,
    payload: {
      statement:
        "La Ilustración promovió el uso de la razón y la educación para cuestionar los privilegios absolutos.",
    },
    answerKey: { isTrue: true },
  },
  {
    id: "55555555-5555-4555-8555-555555555530",
    lessonId: "44444444-4444-4444-8444-444444444415",
    exerciseType: "ordering",
    prompt: "Ordena la estructura lógica clásica de un ensayo argumentativo:",
    explanation:
      "Primero se introduce el tema y la tesis, luego se desarrollan evidencias, se atienden contraargumentos y se cierra con la conclusión.",
    points: 15,
    orderIndex: 1,
    payload: {
      items: [
        { id: "en-3", text: "Refutación de posibles contraargumentos" },
        { id: "en-1", text: "Introducción y planteamiento de la tesis" },
        { id: "en-4", text: "Conclusión sintetizando el hallazgo" },
        { id: "en-2", text: "Cuerpo de argumentos respaldados con evidencias" },
      ],
    },
    answerKey: { correctOrderIds: ["en-1", "en-2", "en-3", "en-4"] },
  },
  {
    id: "55555555-5555-4555-8555-555555555531",
    lessonId: "44444444-4444-4444-8444-444444444415",
    exerciseType: "true_false",
    prompt: "Analiza el papel de un contraargumento bien redactado:",
    explanation:
      "Incluir y refutar objeciones relevantes demuestra rigor intelectual y fortalece la credibilidad del ensayo.",
    points: 15,
    orderIndex: 2,
    payload: {
      statement:
        "Mencionar un contraargumento válido para luego refutarlo debilita automáticamente un ensayo académico.",
    },
    answerKey: { isTrue: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555532",
    lessonId: "44444444-4444-4444-8444-444444444416",
    exerciseType: "multiple_choice",
    prompt:
      "Si un proyecto convencional tiene una TIR del 14% y el costo promedio ponderado de capital (WACC) es del 10%, ¿qué decisión sugiere el criterio financiero?",
    explanation:
      "Cuando TIR > WACC en flujos convencionales, el VAN es positivo y el proyecto genera valor económico.",
    points: 20,
    orderIndex: 1,
    payload: {
      options: [
        { id: "tir-1", text: "Aceptar el proyecto porque rinde por encima del costo de capital" },
        { id: "tir-2", text: "Rechazar el proyecto porque la TIR supera al WACC" },
        { id: "tir-3", text: "El proyecto tiene VAN necesariamente negativo" },
      ],
    },
    answerKey: { correctOptionId: "tir-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555533",
    lessonId: "44444444-4444-4444-8444-444444444416",
    exerciseType: "fill_blank",
    prompt: "Completa las siglas en inglés del costo promedio ponderado de capital:",
    explanation:
      "WACC significa Weighted Average Cost of Capital y combina el costo de la deuda y del capital propio.",
    points: 20,
    orderIndex: 2,
    payload: {
      sentenceTemplate:
        "La tasa que pondera el costo de la deuda y del patrimonio se conoce por sus siglas {{blank}}.",
      wordBank: ["WACC", "EBITDA", "IPC", "PIB"],
    },
    answerKey: { acceptedValues: ["WACC"], caseSensitive: true },
  },

  // ================= PRIMARIA: Lenguaje y Ortografía (4417..4418) =================
  {
    id: "55555555-5555-4555-8555-555555555534",
    lessonId: "44444444-4444-4444-8444-444444444417",
    exerciseType: "multiple_choice",
    prompt: "En la oración «El perro corre rápido por el parque», ¿cuál palabra es el verbo?",
    explanation:
      "«Corre» indica la acción que realiza el sujeto (el perro), por lo tanto es el verbo.",
    points: 10,
    orderIndex: 1,
    payload: {
      options: [
        { id: "len-1", text: "corre" },
        { id: "len-2", text: "perro" },
        { id: "len-3", text: "parque" },
        { id: "len-4", text: "rápido" },
      ],
    },
    answerKey: { correctOptionId: "len-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555535",
    lessonId: "44444444-4444-4444-8444-444444444417",
    exerciseType: "fill_blank",
    prompt: "Completa el tipo de palabra que describe cómo es un objeto o persona:",
    explanation:
      "Los adjetivos calificativos expresan cualidades o características de los sustantivos (ej. azul, grande, feliz).",
    points: 10,
    orderIndex: 2,
    payload: {
      sentenceTemplate:
        "En «casa azul», la palabra «azul» es un {{blank}}.",
      wordBank: ["adjetivo", "verbo", "pronombre", "artículo"],
    },
    answerKey: { acceptedValues: ["adjetivo"], caseSensitive: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555536",
    lessonId: "44444444-4444-4444-8444-444444444417",
    exerciseType: "true_false",
    prompt: "Decide si la siguiente regla de mayúsculas es correcta:",
    explanation:
      "Los nombres propios de personas, ciudades y países siempre comienzan con letra mayúscula.",
    points: 10,
    orderIndex: 3,
    payload: {
      statement: "Los nombres propios como «Sofía» o «México» siempre inician con mayúscula.",
    },
    answerKey: { isTrue: true },
  },
  {
    id: "55555555-5555-4555-8555-555555555537",
    lessonId: "44444444-4444-4444-8444-444444444418",
    exerciseType: "multiple_choice",
    prompt: "¿Cuál de las siguientes palabras es esdrújula y SIEMPRE lleva tilde?",
    explanation:
      "«Brújula» tiene la sílaba tónica en la antepenúltima sílaba (BRÚ-ju-la), por lo que siempre se acentúa.",
    points: 10,
    orderIndex: 1,
    payload: {
      options: [
        { id: "til-1", text: "brújula" },
        { id: "til-2", text: "camino" },
        { id: "til-3", text: "reloj" },
      ],
    },
    answerKey: { correctOptionId: "til-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555538",
    lessonId: "44444444-4444-4444-8444-444444444418",
    exerciseType: "ordering",
    prompt: "Ordena las sílabas para formar correctamente la palabra «mariposa»:",
    explanation: "La separación silábica correcta es ma - ri - po - sa.",
    points: 15,
    orderIndex: 2,
    payload: {
      items: [
        { id: "s-3", text: "po" },
        { id: "s-1", text: "ma" },
        { id: "s-4", text: "sa" },
        { id: "s-2", text: "ri" },
      ],
    },
    answerKey: { correctOrderIds: ["s-1", "s-2", "s-3", "s-4"] },
  },

  // ================= PRIMARIA: Geografía (4419..4420) =================
  {
    id: "55555555-5555-4555-8555-555555555539",
    lessonId: "44444444-4444-4444-8444-444444444419",
    exerciseType: "multiple_choice",
    prompt: "¿Cuál es el océano más grande y profundo del planeta Tierra?",
    explanation:
      "El océano Pacífico cubre cerca de una tercera parte de toda la superficie terrestre.",
    points: 10,
    orderIndex: 1,
    payload: {
      options: [
        { id: "geo-1", text: "Océano Pacífico" },
        { id: "geo-2", text: "Océano Ártico" },
        { id: "geo-3", text: "Océano Índico" },
      ],
    },
    answerKey: { correctOptionId: "geo-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555540",
    lessonId: "44444444-4444-4444-8444-444444444419",
    exerciseType: "fill_blank",
    prompt: "Completa el nombre de la línea imaginaria que divide la Tierra en hemisferio norte y sur:",
    explanation:
      "El Ecuador es el paralelo 0° que divide al planeta en hemisferio norte y hemisferio sur.",
    points: 10,
    orderIndex: 2,
    payload: {
      sentenceTemplate:
        "La línea imaginaria que divide la Tierra en norte y sur se llama {{blank}}.",
      wordBank: ["Ecuador", "Trópico", "Polo", "Meridiano"],
    },
    answerKey: { acceptedValues: ["Ecuador", "ecuador"], caseSensitive: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555541",
    lessonId: "44444444-4444-4444-8444-444444444420",
    exerciseType: "true_false",
    prompt: "Analiza por qué existen el día y la noche:",
    explanation:
      "La rotación de la Tierra sobre su propio eje dura aproximadamente 24 horas y produce el día y la noche.",
    points: 10,
    orderIndex: 1,
    payload: {
      statement:
        "El día y la noche se producen porque la Tierra gira sobre su propio eje (movimiento de rotación).",
    },
    answerKey: { isTrue: true },
  },
  {
    id: "55555555-5555-4555-8555-555555555542",
    lessonId: "44444444-4444-4444-8444-444444444420",
    exerciseType: "ordering",
    prompt: "Ordena las cuatro estaciones del año empezando por la Primavera:",
    explanation:
      "El ciclo anual de estaciones sigue el orden: Primavera → Verano → Otoño → Invierno.",
    points: 15,
    orderIndex: 2,
    payload: {
      items: [
        { id: "est-3", text: "Otoño" },
        { id: "est-1", text: "Primavera" },
        { id: "est-4", text: "Invierno" },
        { id: "est-2", text: "Verano" },
      ],
    },
    answerKey: { correctOrderIds: ["est-1", "est-2", "est-3", "est-4"] },
  },

  // ================= SECUNDARIA: Biología (4421..4422) =================
  {
    id: "55555555-5555-4555-8555-555555555543",
    lessonId: "44444444-4444-4444-8444-444444444421",
    exerciseType: "multiple_choice",
    prompt:
      "¿Qué organelo celular es conocido como la «central energética» porque produce la mayor parte del ATP?",
    explanation:
      "La mitocondria realiza la respiración celular aeróbica generando energía química en forma de ATP.",
    points: 15,
    orderIndex: 1,
    payload: {
      options: [
        { id: "bio-1", text: "Mitocondria" },
        { id: "bio-2", text: "Ribosoma" },
        { id: "bio-3", text: "Pared celular" },
        { id: "bio-4", text: "Vacuola" },
      ],
    },
    answerKey: { correctOptionId: "bio-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555544",
    lessonId: "44444444-4444-4444-8444-444444444421",
    exerciseType: "true_false",
    prompt: "Compara células procariotas y eucariotas:",
    explanation:
      "Las bacterias son células procariotas y su material genético está libre en el citoplasma (nucleoide), sin membrana nuclear.",
    points: 15,
    orderIndex: 2,
    payload: {
      statement:
        "Las células procariotas (como las bacterias) poseen un núcleo rodeado por membrana nuclear.",
    },
    answerKey: { isTrue: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555545",
    lessonId: "44444444-4444-4444-8444-444444444422",
    exerciseType: "ordering",
    prompt: "Ordena el recorrido que sigue el alimento en el sistema digestivo humano:",
    explanation:
      "El alimento entra por la boca, baja por el esófago al estómago y luego pasa al intestino delgado donde se absorben nutrientes.",
    points: 15,
    orderIndex: 1,
    payload: {
      items: [
        { id: "dig-3", text: "Estómago" },
        { id: "dig-1", text: "Boca" },
        { id: "dig-4", text: "Intestino delgado" },
        { id: "dig-2", text: "Esófago" },
      ],
    },
    answerKey: { correctOrderIds: ["dig-1", "dig-2", "dig-3", "dig-4"] },
  },
  {
    id: "55555555-5555-4555-8555-555555555546",
    lessonId: "44444444-4444-4444-8444-444444444422",
    exerciseType: "fill_blank",
    prompt: "Completa el tipo de células sanguíneas encargadas de transportar oxígeno:",
    explanation:
      "Los glóbulos rojos (eritrocitos) contienen hemoglobina que transporta el oxígeno desde los pulmones a todo el cuerpo.",
    points: 15,
    orderIndex: 2,
    payload: {
      sentenceTemplate:
        "Los glóbulos {{blank}} transportan oxígeno gracias a la hemoglobina.",
      wordBank: ["rojos", "blancos", "azules", "verdes"],
    },
    answerKey: { acceptedValues: ["rojos"], caseSensitive: false },
  },

  // ================= SECUNDARIA: Inglés Académico (4423..4424) =================
  {
    id: "55555555-5555-4555-8555-555555555547",
    lessonId: "44444444-4444-4444-8444-444444444423",
    exerciseType: "multiple_choice",
    prompt: "Completa correctamente la rutina diaria: «She ___ to school every morning.»",
    explanation:
      "En Present Simple con tercera persona singular (he/she/it), el verbo 'go' añade '-es': goes.",
    points: 10,
    orderIndex: 1,
    payload: {
      options: [
        { id: "en-1", text: "goes" },
        { id: "en-2", text: "go" },
        { id: "en-3", text: "going" },
        { id: "en-4", text: "gone" },
      ],
    },
    answerKey: { correctOptionId: "en-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555548",
    lessonId: "44444444-4444-4444-8444-444444444423",
    exerciseType: "fill_blank",
    prompt: "Completa la oración sobre una acción que ocurre justo ahora (Present Continuous):",
    explanation:
      "Con 'right now' usamos am/is/are + verbo con -ing: They are studying.",
    points: 15,
    orderIndex: 2,
    payload: {
      sentenceTemplate: "Right now, they are {{blank}} for the science test.",
      wordBank: ["studying", "study", "studied", "studies"],
    },
    answerKey: { acceptedValues: ["studying"], caseSensitive: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555549",
    lessonId: "44444444-4444-4444-8444-444444444424",
    exerciseType: "multiple_choice",
    prompt: "Elige el conector causal correcto: «We stayed inside ___ it was raining heavily.»",
    explanation:
      "«Because» introduce la causa o razón de una acción (porque estaba lloviendo fuerte).",
    points: 15,
    orderIndex: 1,
    payload: {
      options: [
        { id: "con-1", text: "because" },
        { id: "con-2", text: "but" },
        { id: "con-3", text: "or" },
      ],
    },
    answerKey: { correctOptionId: "con-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555550",
    lessonId: "44444444-4444-4444-8444-444444444424",
    exerciseType: "fill_blank",
    prompt: "Escribe el pasado simple (Past Simple) del verbo irregular «buy»:",
    explanation: "El pasado simple de 'buy' (comprar) es 'bought'.",
    points: 15,
    orderIndex: 2,
    payload: {
      sentenceTemplate: "Yesterday I {{blank}} a new notebook.",
      wordBank: ["bought", "buyed", "buys", "buying"],
    },
    answerKey: { acceptedValues: ["bought"], caseSensitive: false },
  },

  // ================= PREPARATORIA: Química (4425..4426) =================
  {
    id: "55555555-5555-4555-8555-555555555551",
    lessonId: "44444444-4444-4444-8444-444444444425",
    exerciseType: "fill_blank",
    prompt: "Escribe la fórmula química exacta del cloruro de sodio (sal de mesa, respeta mayúsculas):",
    explanation:
      "El sodio tiene símbolo Na y el cloro Cl; al unirse mediante enlace iónico forman NaCl.",
    points: 15,
    orderIndex: 1,
    payload: {
      sentenceTemplate: "La fórmula química del cloruro de sodio es {{blank}}.",
      wordBank: ["NaCl", "nacl", "KCl", "HCl"],
    },
    answerKey: { acceptedValues: ["NaCl"], caseSensitive: true },
  },
  {
    id: "55555555-5555-4555-8555-555555555552",
    lessonId: "44444444-4444-4444-8444-444444444425",
    exerciseType: "multiple_choice",
    prompt: "¿Qué caracteriza principalmente a un enlace covalente entre dos átomos no metálicos?",
    explanation:
      "En el enlace covalente los átomos comparten pares de electrones para completar su octeto.",
    points: 15,
    orderIndex: 2,
    payload: {
      options: [
        { id: "qui-1", text: "Comparten uno o más pares de electrones" },
        { id: "qui-2", text: "Fusionan sus núcleos atómicos" },
        { id: "qui-3", text: "Solo ocurre entre gases nobles inertes" },
      ],
    },
    answerKey: { correctOptionId: "qui-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555553",
    lessonId: "44444444-4444-4444-8444-444444444426",
    exerciseType: "ordering",
    prompt: "Ordena estas sustancias de la MÁS ÁCIDA (menor pH) a la MÁS BÁSICA (mayor pH):",
    explanation:
      "Jugo de limón (pH ≈ 2) < Agua pura neutra (pH = 7) < Jabón líquido alcalino (pH ≈ 10).",
    points: 20,
    orderIndex: 1,
    payload: {
      items: [
        { id: "ph-2", text: "Agua pura (pH = 7)" },
        { id: "ph-3", text: "Solución jabonosa alcalina (pH ≈ 10)" },
        { id: "ph-1", text: "Jugo de limón (pH ≈ 2)" },
      ],
    },
    answerKey: { correctOrderIds: ["ph-1", "ph-2", "ph-3"] },
  },
  {
    id: "55555555-5555-4555-8555-555555555554",
    lessonId: "44444444-4444-4444-8444-444444444426",
    exerciseType: "true_false",
    prompt: "Evalúa esta afirmación sobre la escala logarítmica de pH:",
    explanation:
      "Una solución con pH menor a 7 es ácida; las soluciones básicas (alcalinas) tienen pH mayor a 7.",
    points: 15,
    orderIndex: 2,
    payload: {
      statement: "Una sustancia acuosa con pH = 3 se clasifica como una base fuerte.",
    },
    answerKey: { isTrue: false },
  },

  // ================= PREPARATORIA: Cálculo Diferencial (4427..4428) =================
  {
    id: "55555555-5555-4555-8555-555555555555",
    lessonId: "44444444-4444-4444-8444-444444444427",
    exerciseType: "fill_blank",
    prompt: "Evalúa el límite por sustitución directa: lim (x → 3) de (2x + 4):",
    explanation:
      "Como 2x + 4 es un polinomio continuo en todo ℝ, sustituimos x = 3: 2(3) + 4 = 10.",
    points: 15,
    orderIndex: 1,
    payload: {
      sentenceTemplate: "lim (x → 3) (2x + 4) = {{blank}}",
      wordBank: ["10", "6", "14", "9"],
    },
    answerKey: { acceptedValues: ["10"], caseSensitive: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555556",
    lessonId: "44444444-4444-4444-8444-444444444427",
    exerciseType: "multiple_choice",
    prompt: "Al evaluar lim (x → 2) de (x² - 4) / (x - 2), ¿cuál es el valor tras factorizar y simplificar?",
    explanation:
      "Factorizando x² - 4 = (x - 2)(x + 2), cancelamos (x - 2) y evaluamos x + 2 en x = 2, obteniendo 4.",
    points: 20,
    orderIndex: 2,
    payload: {
      options: [
        { id: "lim-1", text: "4" },
        { id: "lim-2", text: "0" },
        { id: "lim-3", text: "2" },
        { id: "lim-4", text: "Infinito" },
      ],
    },
    answerKey: { correctOptionId: "lim-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555557",
    lessonId: "44444444-4444-4444-8444-444444444428",
    exerciseType: "multiple_choice",
    prompt: "¿Cuál es la derivada f'(x) de la función f(x) = 3x² + 5x - 7?",
    explanation:
      "Aplicando la regla de la potencia: d/dx(3x²) = 6x, d/dx(5x) = 5 y la derivada de la constante -7 es 0.",
    points: 20,
    orderIndex: 1,
    payload: {
      options: [
        { id: "der-1", text: "6x + 5" },
        { id: "der-2", text: "3x + 5" },
        { id: "der-3", text: "6x² + 5" },
        { id: "der-4", text: "6x - 7" },
      ],
    },
    answerKey: { correctOptionId: "der-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555558",
    lessonId: "44444444-4444-4444-8444-444444444428",
    exerciseType: "true_false",
    prompt: "Interpreta geométricamente la derivada en un punto:",
    explanation:
      "La derivada f'(a) representa exactamente la pendiente de la recta tangente a la curva en x = a.",
    points: 15,
    orderIndex: 2,
    payload: {
      statement:
        "La derivada de una función en un punto equivale a la pendiente de la recta tangente en ese punto.",
    },
    answerKey: { isTrue: true },
  },

  // ================= UNIVERSIDAD: Bases de Datos SQL (4429..4430) =================
  {
    id: "55555555-5555-4555-8555-555555555559",
    lessonId: "44444444-4444-4444-8444-444444444429",
    exerciseType: "ordering",
    prompt: "Ordena el orden LÓGICO de ejecución interna de una consulta SQL:",
    explanation:
      "El motor SQL evalúa primero FROM, filtra filas con WHERE, proyecta columnas en SELECT y finalmente ordena con ORDER BY.",
    points: 20,
    orderIndex: 1,
    payload: {
      items: [
        { id: "sql-3", text: "SELECT (proyección de columnas)" },
        { id: "sql-1", text: "FROM (origen de tablas y JOINs)" },
        { id: "sql-4", text: "ORDER BY (ordenamiento final)" },
        { id: "sql-2", text: "WHERE (filtrado de filas)" },
      ],
    },
    answerKey: { correctOrderIds: ["sql-1", "sql-2", "sql-3", "sql-4"] },
  },
  {
    id: "55555555-5555-4555-8555-555555555560",
    lessonId: "44444444-4444-4444-8444-444444444429",
    exerciseType: "multiple_choice",
    prompt:
      "¿Qué tipo de JOIN devuelve TODOS los registros de la tabla izquierda y `NULL` cuando no existe coincidencia en la tabla derecha?",
    explanation:
      "LEFT JOIN (o LEFT OUTER JOIN) conserva todas las filas de la tabla izquierda independientemente de si tienen pareja a la derecha.",
    points: 20,
    orderIndex: 2,
    payload: {
      options: [
        { id: "join-1", text: "LEFT JOIN" },
        { id: "join-2", text: "INNER JOIN" },
        { id: "join-3", text: "CROSS JOIN" },
      ],
    },
    answerKey: { correctOptionId: "join-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555561",
    lessonId: "44444444-4444-4444-8444-444444444430",
    exerciseType: "fill_blank",
    prompt: "Completa el acrónimo de las 4 propiedades que garantizan transacciones seguras en PostgreSQL:",
    explanation:
      "ACID corresponde a Atomicity (Atomicidad), Consistency (Consistencia), Isolation (Aislamiento) y Durability (Durabilidad).",
    points: 20,
    orderIndex: 1,
    payload: {
      sentenceTemplate:
        "Las transacciones confiables en bases relacionales cumplen las propiedades {{blank}}.",
      wordBank: ["ACID", "REST", "HTTP", "CRUD"],
    },
    answerKey: { acceptedValues: ["ACID"], caseSensitive: true },
  },
  {
    id: "55555555-5555-4555-8555-555555555562",
    lessonId: "44444444-4444-4444-8444-444444444430",
    exerciseType: "true_false",
    prompt: "Evalúa el impacto de agregar índices indiscriminadamente en una tabla:",
    explanation:
      "Los índices aceleran las lecturas (SELECT/WHERE), pero añaden costo en espacio y ralentizan escrituras (INSERT/UPDATE/DELETE) porque deben mantenerse actualizados.",
    points: 20,
    orderIndex: 2,
    payload: {
      statement:
        "Crear un índice en cada columna de una tabla siempre acelera tanto las lecturas como las inserciones masivas.",
    },
    answerKey: { isTrue: false },
  },

  // ================= UNIVERSIDAD: Probabilidad y Ciencia de Datos (4431..4432) =================
  {
    id: "55555555-5555-4555-8555-555555555563",
    lessonId: "44444444-4444-4444-8444-444444444431",
    exerciseType: "multiple_choice",
    prompt:
      "Dos eventos A y B son estadísticamente independientes si P(A) = 0.5 y P(B) = 0.4. ¿Cuánto vale P(A ∩ B)?",
    explanation:
      "Para eventos independientes se cumple P(A ∩ B) = P(A) · P(B) = 0.5 × 0.4 = 0.20.",
    points: 20,
    orderIndex: 1,
    payload: {
      options: [
        { id: "pr-1", text: "0.20" },
        { id: "pr-2", text: "0.90" },
        { id: "pr-3", text: "0.10" },
        { id: "pr-4", text: "0.45" },
      ],
    },
    answerKey: { correctOptionId: "pr-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555564",
    lessonId: "44444444-4444-4444-8444-444444444431",
    exerciseType: "true_false",
    prompt: "Evalúa esta relación clásica en análisis de datos:",
    explanation:
      "Dos variables pueden correlacionarse por azar o por una tercera variable oculta (confusora) sin que una cause a la otra.",
    points: 20,
    orderIndex: 2,
    payload: {
      statement:
        "Una correlación lineal alta (r = 0.92) entre dos variables demuestra automáticamente relación de causalidad directa.",
    },
    answerKey: { isTrue: false },
  },
  {
    id: "55555555-5555-4555-8555-555555555565",
    lessonId: "44444444-4444-4444-8444-444444444432",
    exerciseType: "multiple_choice",
    prompt:
      "Un modelo de Machine Learning alcanza 99% de exactitud en entrenamiento pero solo 61% en el conjunto de prueba. ¿Qué fenómeno presenta?",
    explanation:
      "El sobreajuste (overfitting) ocurre cuando el modelo memoriza el ruido del entrenamiento y falla al generalizar a datos nuevos.",
    points: 20,
    orderIndex: 1,
    payload: {
      options: [
        { id: "ml-1", text: "Sobreajuste (Overfitting / alta varianza)" },
        { id: "ml-2", text: "Subajuste extremo (Underfitting)" },
        { id: "ml-3", text: "Generalización óptima" },
      ],
    },
    answerKey: { correctOptionId: "ml-1" },
  },
  {
    id: "55555555-5555-4555-8555-555555555566",
    lessonId: "44444444-4444-4444-8444-444444444432",
    exerciseType: "ordering",
    prompt: "Ordena un flujo de Machine Learning limpio para evitar fuga de datos (data leakage):",
    explanation:
      "Dividir train/test antes de ajustar escaladores o transformadores evita filtrar información estadística del conjunto de prueba.",
    points: 20,
    orderIndex: 2,
    payload: {
      items: [
        { id: "ml-s3", text: "Entrenar el modelo y validar hiperparámetros en validación cruzada" },
        { id: "ml-s1", text: "Dividir el conjunto de datos en entrenamiento y prueba (train/test)" },
        { id: "ml-s4", text: "Evaluar métricas finales una sola vez sobre el conjunto de prueba" },
        { id: "ml-s2", text: "Ajustar imputación y escalado únicamente sobre entrenamiento" },
      ],
    },
    answerKey: { correctOrderIds: ["ml-s1", "ml-s2", "ml-s3", "ml-s4"] },
  },
];
