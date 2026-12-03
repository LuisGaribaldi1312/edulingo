import type { Lesson, Question, Subject, Unit } from "@/types";
import { ACADEMIC_LEVELS } from "./academic-levels";

export const SEED_SUBJECTS: Subject[] = [
  // ================= PRIMARIA =================
  {
    id: "subj-prim-mate",
    levelId: "primaria",
    slug: "primaria-matematicas-visuales",
    name: "Matemáticas Aventureras",
    description:
      "Fracciones con pizzas, sumas rápidas y patrones geométricos explicados paso a paso.",
    category: "matematicas",
    iconName: "PieChart",
    accentColor: "#10b981",
    estimatedHours: 3.5,
    orderIndex: 1,
    isPublished: true,
  },
  {
    id: "subj-prim-ciencias",
    levelId: "primaria",
    slug: "primaria-ciencias-naturaleza",
    name: "Exploradores de la Naturaleza",
    description:
      "Descubre el ciclo del agua, los ecosistemas y cómo funcionan las plantas.",
    category: "ciencias",
    iconName: "Leaf",
    accentColor: "#14b8a6",
    estimatedHours: 2.5,
    orderIndex: 2,
    isPublished: true,
  },

  // ================= SECUNDARIA =================
  {
    id: "subj-sec-algebra",
    levelId: "secundaria",
    slug: "secundaria-prealgebra-logica",
    name: "Pre-Álgebra y Retos Lógicos",
    description:
      "Domina incógnitas, jerarquía de operaciones y ecuaciones lineales sin memorizar a ciegas.",
    category: "matematicas",
    iconName: "Calculator",
    accentColor: "#0ea5e9",
    estimatedHours: 4.5,
    orderIndex: 1,
    isPublished: true,
  },
  {
    id: "subj-sec-historia",
    levelId: "secundaria",
    slug: "secundaria-historia-universal",
    name: "Historia en Conexión",
    description:
      "Comprende causas y consecuencias desde las civilizaciones antiguas hasta la era moderna.",
    category: "humanidades",
    iconName: "Globe",
    accentColor: "#3b82f6",
    estimatedHours: 3.0,
    orderIndex: 2,
    isPublished: true,
  },

  // ================= PREPARATORIA =================
  {
    id: "subj-prep-fisica",
    levelId: "preparatoria",
    slug: "preparatoria-fisica-mecanica",
    name: "Física: Movimiento y Fuerzas",
    description:
      "Cinemática, Leyes de Newton y despeje analítico con enfoque pre-examen de admisión.",
    category: "ciencias",
    iconName: "Zap",
    accentColor: "#8b5cf6",
    estimatedHours: 6.0,
    orderIndex: 1,
    isPublished: true,
  },
  {
    id: "subj-prep-redaccion",
    levelId: "preparatoria",
    slug: "preparatoria-argumentacion-lectura",
    name: "Lectura Crítica y Argumentación",
    description:
      "Identifica falacias lógicas, tesis centrales y estructura ensayos claros y persuasivos.",
    category: "lenguaje",
    iconName: "PenTool",
    accentColor: "#a855f7",
    estimatedHours: 4.0,
    orderIndex: 2,
    isPublished: true,
  },

  // ================= UNIVERSIDAD =================
  {
    id: "subj-uni-algoritmos",
    levelId: "universidad",
    slug: "universidad-algoritmos-estructuras",
    name: "Algoritmos y Complejidad",
    description:
      "Notación Big-O, estructuras de datos, tablas hash y diseño eficiente de software.",
    category: "tecnologia",
    iconName: "Code2",
    accentColor: "#f59e0b",
    estimatedHours: 8.0,
    orderIndex: 1,
    isPublished: true,
  },
  {
    id: "subj-uni-finanzas",
    levelId: "universidad",
    slug: "universidad-finanzas-corporativas",
    name: "Ingeniería Financiera y Negocios",
    description:
      "Valor del dinero en el tiempo, flujo de efectivo descontado (VAN/VPN) y toma de decisiones.",
    category: "negocios",
    iconName: "TrendingUp",
    accentColor: "#eab308",
    estimatedHours: 6.5,
    orderIndex: 2,
    isPublished: true,
  },
];

export const SEED_UNITS: Unit[] = [
  // Primaria - Matemáticas
  {
    id: "unit-prim-fracciones",
    subjectId: "subj-prim-mate",
    title: "Unidad 1: El Mundo en Partes Iguales",
    subtitle: "Comprende mitades, tercios y cuartos con objetos reales",
    learningObjective:
      "Identificar numerador y denominador y comparar fracciones sencillas visualmente.",
    orderIndex: 1,
  },
  // Primaria - Ciencias
  {
    id: "unit-prim-agua",
    subjectId: "subj-prim-ciencias",
    title: "Unidad 1: El Viaje del Agua",
    subtitle: "Del océano a las nubes y de regreso",
    learningObjective:
      "Reconocer las fases del ciclo hidrológico y los estados físicos del agua.",
    orderIndex: 1,
  },
  // Secundaria - Pre-Álgebra
  {
    id: "unit-sec-ecuaciones",
    subjectId: "subj-sec-algebra",
    title: "Unidad 1: Balanzas y Ecuaciones",
    subtitle: "Despeja la incógnita manteniendo el equilibrio",
    learningObjective:
      "Aplicar jerarquía de operaciones y resolver ecuaciones lineales ax + b = c.",
    orderIndex: 1,
  },
  // Secundaria - Historia
  {
    id: "unit-sec-revoluciones",
    subjectId: "subj-sec-historia",
    title: "Unidad 1: Ideas que Cambiaron el Mundo",
    subtitle: "Ilustración y Revolución Industrial",
    learningObjective:
      "Ordenar procesos históricos clave y distinguir causas económicas y sociales.",
    orderIndex: 1,
  },
  // Preparatoria - Física
  {
    id: "unit-prep-newton",
    subjectId: "subj-prep-fisica",
    title: "Unidad 1: Cinemática y Dinámica de Newton",
    subtitle: "Velocidad, aceleración y fuerzas resultantes",
    learningObjective:
      "Modelar problemas de MRUA y aplicar F = m·a en sistemas físicos ideales.",
    orderIndex: 1,
  },
  // Preparatoria - Redacción
  {
    id: "unit-prep-falacias",
    subjectId: "subj-prep-redaccion",
    title: "Unidad 1: Estructura Argumentativa",
    subtitle: "Premisas, conclusiones y falacias frecuentes",
    learningObjective:
      "Evaluar la validez lógica de un argumento y detectar falacias ad hominem o falsa dicotomía.",
    orderIndex: 1,
  },
  // Universidad - Algoritmos
  {
    id: "unit-uni-bigo",
    subjectId: "subj-uni-algoritmos",
    title: "Unidad 1: Complejidad Asintótica y Búsqueda",
    subtitle: "Escalabilidad temporal y espacial en producción",
    learningObjective:
      "Analizar cotas O(1), O(log n), O(n) y O(n²) y elegir estructuras óptimas.",
    orderIndex: 1,
  },
  // Universidad - Finanzas
  {
    id: "unit-uni-van",
    subjectId: "subj-uni-finanzas",
    title: "Unidad 1: Evaluación de Proyectos de Inversión",
    subtitle: "Tasa de descuento, interés compuesto y VAN",
    learningObjective:
      "Calcular el Valor Actual Neto (VAN) e interpretar criterios de rentabilidad.",
    orderIndex: 1,
  },
];

export const SEED_LESSONS: Lesson[] = [
  // --- Primaria: Matemáticas (Ruta de 3 nodos con desbloqueo secuencial) ---
  {
    id: "les-prim-frac-1",
    unitId: "unit-prim-fracciones",
    slug: "partes-de-una-pizza",
    title: "Partes de una Pizza",
    summary: "Descubre qué significan el número de arriba y el de abajo.",
    orderIndex: 1,
    prerequisiteLessonIds: [],
    baseXpReward: 20,
    estimatedMinutes: 3,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },
  {
    id: "les-prim-frac-2",
    unitId: "unit-prim-fracciones",
    slug: "sumando-rebanadas-iguales",
    title: "Sumando Rebanadas",
    summary: "Suma fracciones que tienen el mismo denominador.",
    orderIndex: 2,
    prerequisiteLessonIds: ["les-prim-frac-1"],
    baseXpReward: 25,
    estimatedMinutes: 4,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },
  {
    id: "les-prim-ciencias-1",
    unitId: "unit-prim-agua",
    slug: "el-ciclo-del-agua",
    title: "El Ciclo del Agua",
    summary: "Evaporación, condensación y precipitación explicadas fácil.",
    orderIndex: 1,
    prerequisiteLessonIds: [],
    baseXpReward: 20,
    estimatedMinutes: 3,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },

  // --- Secundaria: Pre-Álgebra & Historia ---
  {
    id: "les-sec-alg-1",
    unitId: "unit-sec-ecuaciones",
    slug: "jerarquia-operaciones",
    title: "El Orden Sí Importa",
    summary: "Paréntesis, potencias, multiplicaciones y sumas sin trampas.",
    orderIndex: 1,
    prerequisiteLessonIds: [],
    baseXpReward: 25,
    estimatedMinutes: 4,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },
  {
    id: "les-sec-alg-2",
    unitId: "unit-sec-ecuaciones",
    slug: "reto-ecuaciones-primer-grado",
    title: "Reto Relámpago: Despeja X",
    summary: "Resuelve ecuaciones paso a paso contra el reloj.",
    orderIndex: 2,
    prerequisiteLessonIds: ["les-sec-alg-1"],
    baseXpReward: 30,
    estimatedMinutes: 4,
    isTimedChallenge: true,
    timeLimitSeconds: 120,
  },
  {
    id: "les-sec-hist-1",
    unitId: "unit-sec-revoluciones",
    slug: "vapor-y-fabricas",
    title: "Vapor, Carbón y Fábricas",
    summary: "Por qué la Revolución Industrial transformó las ciudades.",
    orderIndex: 1,
    prerequisiteLessonIds: [],
    baseXpReward: 25,
    estimatedMinutes: 4,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },

  // --- Preparatoria: Física & Argumentación ---
  {
    id: "les-prep-fis-1",
    unitId: "unit-prep-newton",
    slug: "segunda-ley-newton",
    title: "Fuerza, Masa y Aceleración",
    summary: "Domina la Segunda Ley de Newton y sus unidades en el SI.",
    orderIndex: 1,
    prerequisiteLessonIds: [],
    baseXpReward: 30,
    estimatedMinutes: 5,
    isTimedChallenge: true,
    timeLimitSeconds: 90,
  },
  {
    id: "les-prep-fis-2",
    unitId: "unit-prep-newton",
    slug: "graficas-velocidad-tiempo",
    title: "Aceleración y Caída Libre",
    summary: "Interpreta cambios de velocidad y gravedad terrestre.",
    orderIndex: 2,
    prerequisiteLessonIds: ["les-prep-fis-1"],
    baseXpReward: 35,
    estimatedMinutes: 5,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },
  {
    id: "les-prep-red-1",
    unitId: "unit-prep-falacias",
    slug: "detectando-falacias",
    title: "Detector de Falacias",
    summary: "Distingue argumentos sólidos de trampas retóricas comunes.",
    orderIndex: 1,
    prerequisiteLessonIds: [],
    baseXpReward: 30,
    estimatedMinutes: 4,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },

  // --- Universidad: Algoritmos & Finanzas ---
  {
    id: "les-uni-algo-1",
    unitId: "unit-uni-bigo",
    slug: "complejidad-big-o-esencial",
    title: "Complejidad Big-O en Código Real",
    summary: "Evalúa bucles anidados, búsqueda binaria y accesos en Hash Map.",
    orderIndex: 1,
    prerequisiteLessonIds: [],
    baseXpReward: 40,
    estimatedMinutes: 6,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },
  {
    id: "les-uni-algo-2",
    unitId: "unit-uni-bigo",
    slug: "optimizacion-con-tablas-hash",
    title: "De O(n²) a O(n) con Hashing",
    summary: "Caso técnico: optimización del problema Two-Sum y colisiones.",
    orderIndex: 2,
    prerequisiteLessonIds: ["les-uni-algo-1"],
    baseXpReward: 45,
    estimatedMinutes: 6,
    isTimedChallenge: true,
    timeLimitSeconds: 180,
  },
  {
    id: "les-uni-fin-1",
    unitId: "unit-uni-van",
    slug: "valor-actual-neto-van",
    title: "Valor del Dinero en el Tiempo y VAN",
    summary: "Descuenta flujos futuros y decide si un proyecto crea valor.",
    orderIndex: 1,
    prerequisiteLessonIds: [],
    baseXpReward: 40,
    estimatedMinutes: 6,
    isTimedChallenge: false,
    timeLimitSeconds: null,
  },
];

export const SEED_QUESTIONS: Question[] = [
  // =========================================================================
  // PRIMARIA - Lección 1: Partes de una Pizza (4 tipos de ejercicios)
  // =========================================================================
  {
    id: "q-prim-frac1-1",
    lessonId: "les-prim-frac-1",
    orderIndex: 1,
    type: "multiple_choice",
    difficulty: "basico",
    prompt:
      "Si cortamos una pizza en 4 rebanadas iguales y te comes 1 rebanada, ¿qué fracción comiste?",
    hint: "El número de abajo indica el total de rebanadas iguales.",
    explanation:
      "¡Exacto! El denominador (4) muestra las partes totales y el numerador (1) la rebanada que comiste: 1/4.",
    points: 10,
    payload: {
      options: [
        { id: "opt-a", text: "1/4 (un cuarto)" },
        {
          id: "opt-b",
          text: "4/1 (cuatro enteros)",
          feedbackTag: "Invertiste las partes con el total.",
        },
        { id: "opt-c", text: "1/2 (un medio)" },
        { id: "opt-d", text: "3/4 (tres cuartos)" },
      ],
      correctOptionId: "opt-a",
    },
  },
  {
    id: "q-prim-frac1-2",
    lessonId: "les-prim-frac-1",
    orderIndex: 2,
    type: "fill_blank",
    difficulty: "basico",
    prompt: "Completa el nombre de la parte de abajo de una fracción:",
    hint: "Empieza con 'deno...' e indica en cuántas partes se divide el entero.",
    explanation:
      "El denominador nos dice en cuántas partes iguales se dividió el entero, mientras que el numerador indica cuántas tomamos.",
    points: 10,
    payload: {
      templateWithBlank:
        "En la fracción 3/5, el número 5 se llama {{blank}}.",
      acceptedAnswers: ["denominador"],
      wordBank: ["denominador", "numerador", "entero", "doble"],
      caseSensitive: false,
      placeholder: "Escribe o elige una palabra",
    },
  },
  {
    id: "q-prim-frac1-3",
    lessonId: "les-prim-frac-1",
    orderIndex: 3,
    type: "true_false",
    difficulty: "basico",
    prompt: "Observa con cuidado y decide si es verdadero o falso:",
    explanation:
      "Al partir un pastel en 2 pedazos iguales cada pedazo es más grande que si lo partes en 8 pedazos pequeños.",
    points: 10,
    payload: {
      statement:
        "Si tienes hambre, 1/2 de pastel es una porción más grande que 1/8 del mismo pastel.",
      correctValue: true,
      justificationOptions: [
        {
          id: "just-1",
          text: "Porque dividir entre 2 deja pedazos más grandes que dividir entre 8.",
        },
        {
          id: "just-2",
          text: "Porque el número 8 siempre vale más que el 2 sin importar dónde esté.",
        },
      ],
      correctJustificationId: "just-1",
    },
  },
  {
    id: "q-prim-frac1-4",
    lessonId: "les-prim-frac-1",
    orderIndex: 4,
    type: "ordering",
    difficulty: "intermedio",
    prompt:
      "Ordena estas porciones de barra de chocolate de la MÁS PEQUEÑA a la MÁS GRANDE:",
    hint: "Todos tienen denominador 4: fíjate cuántas partes tiene cada una.",
    explanation:
      "Cuando el denominador es igual (cuartos), basta ordenar el numerador de menor a mayor: 1/4 < 2/4 < 3/4 < 4/4.",
    points: 15,
    payload: {
      items: [
        { id: "step-3", label: "3/4 de barra" },
        { id: "step-1", label: "1/4 de barra" },
        { id: "step-4", label: "4/4 (barra completa)" },
        { id: "step-2", label: "2/4 de barra" },
      ],
      correctOrderIds: ["step-1", "step-2", "step-3", "step-4"],
    },
  },

  // PRIMARIA - Lección 2: Sumando Rebanadas
  {
    id: "q-prim-frac2-1",
    lessonId: "les-prim-frac-2",
    orderIndex: 1,
    type: "multiple_choice",
    difficulty: "basico",
    prompt: "¿Cuánto es 2/6 + 3/6?",
    hint: "Suma solo los números de arriba; los sextos siguen siendo sextos.",
    explanation:
      "Cuando el denominador es igual (6), sumamos los numeradores (2 + 3 = 5) y conservamos el 6: 5/6.",
    points: 10,
    payload: {
      options: [
        { id: "a", text: "5/6" },
        {
          id: "b",
          text: "5/12",
          feedbackTag: "¡Cuidado! El denominador no se suma.",
        },
        { id: "c", text: "6/5" },
        { id: "d", text: "1/6" },
      ],
      correctOptionId: "a",
    },
  },
  {
    id: "q-prim-frac2-2",
    lessonId: "les-prim-frac-2",
    orderIndex: 2,
    type: "fill_blank",
    difficulty: "basico",
    prompt: "Completa el numerador que falta para formar un entero:",
    explanation: "Como 3 + 5 = 8, entonces 3/8 + 5/8 = 8/8, ¡un entero completo!",
    points: 10,
    payload: {
      templateWithBlank: "3/8 + {{blank}}/8 = 8/8",
      acceptedAnswers: ["5", "cinco"],
      wordBank: ["5", "8", "3", "11"],
      caseSensitive: false,
    },
  },

  // PRIMARIA - Ciencias: El Ciclo del Agua
  {
    id: "q-prim-agua-1",
    lessonId: "les-prim-ciencias-1",
    orderIndex: 1,
    type: "ordering",
    difficulty: "basico",
    prompt: "Ordena el viaje de una gota de agua empezando en el mar bajo el sol:",
    explanation:
      "El sol calienta el mar (evaporación), el vapor forma nubes (condensación) y cae como lluvia (precipitación).",
    points: 15,
    payload: {
      items: [
        { id: "cond", label: "Condensación: el vapor se enfría y forma nubes" },
        { id: "evap", label: "Evaporación: el sol calienta el agua del mar" },
        { id: "prec", label: "Precipitación: el agua cae como lluvia o nieve" },
      ],
      correctOrderIds: ["evap", "cond", "prec"],
    },
  },
  {
    id: "q-prim-agua-2",
    lessonId: "les-prim-ciencias-1",
    orderIndex: 2,
    type: "multiple_choice",
    difficulty: "basico",
    prompt: "¿En qué estado físico está un cubo de hielo?",
    explanation:
      "A bajas temperaturas (0 °C o menos), el agua pasa a estado sólido formando hielo.",
    points: 10,
    payload: {
      options: [
        { id: "sol", text: "Sólido" },
        { id: "liq", text: "Líquido" },
        { id: "gas", text: "Gaseoso" },
      ],
      correctOptionId: "sol",
    },
  },

  // =========================================================================
  // SECUNDARIA - Lección 1: Jerarquía de Operaciones
  // =========================================================================
  {
    id: "q-sec-alg1-1",
    lessonId: "les-sec-alg-1",
    orderIndex: 1,
    type: "multiple_choice",
    difficulty: "intermedio",
    prompt: "¿Cuál es el resultado correcto de la expresión: 4 + 3 × 5?",
    contextSnippet: "4 + 3 × 5 = ?",
    hint: "Las multiplicaciones se resuelven antes que las sumas.",
    explanation:
      "Por jerarquía de operaciones, primero calculamos 3 × 5 = 15, y después sumamos 4 + 15 = 19.",
    points: 10,
    payload: {
      options: [
        { id: "opt-19", text: "19" },
        {
          id: "opt-35",
          text: "35",
          feedbackTag: "Sumaste 4 + 3 primero; recuerda multiplicar antes.",
        },
        { id: "opt-12", text: "12" },
        { id: "opt-23", text: "23" },
      ],
      correctOptionId: "opt-19",
    },
  },
  {
    id: "q-sec-alg1-2",
    lessonId: "les-sec-alg-1",
    orderIndex: 2,
    type: "ordering",
    difficulty: "intermedio",
    prompt:
      "Ordena de PRIMERO a ÚLTIMO según la jerarquía estándar de operaciones:",
    explanation:
      "La regla PEMDAS evalúa primero signos de agrupación (paréntesis), luego potencias/raíces, después multiplicación/división y al final suma/resta.",
    points: 15,
    payload: {
      items: [
        { id: "mul", label: "Multiplicaciones y divisiones (de izquierda a derecha)" },
        { id: "par", label: "Paréntesis y corchetes internos" },
        { id: "sum", label: "Sumas y restas finales" },
        { id: "pot", label: "Potencias y raíces cuadradas" },
      ],
      correctOrderIds: ["par", "pot", "mul", "sum"],
    },
  },
  {
    id: "q-sec-alg1-3",
    lessonId: "les-sec-alg-1",
    orderIndex: 3,
    type: "fill_blank",
    difficulty: "intermedio",
    prompt: "Calcula el valor exacto respetando los paréntesis:",
    contextSnippet: "2 × (10 - 4)² ÷ 6",
    hint: "(10 - 4) = 6, luego eleva 6 al cuadrado.",
    explanation:
      "(10 - 4) = 6; luego 6² = 36; después 2 × 36 = 72 y finalmente 72 ÷ 6 = 12.",
    points: 15,
    payload: {
      templateWithBlank: "El resultado final es {{blank}}",
      acceptedAnswers: ["12"],
      wordBank: ["12", "6", "24", "36"],
      caseSensitive: false,
    },
  },
  {
    id: "q-sec-alg1-4",
    lessonId: "les-sec-alg-1",
    orderIndex: 4,
    type: "true_false",
    difficulty: "intermedio",
    prompt: "Evalúa la siguiente igualdad numérica:",
    explanation:
      "En -3² el exponente solo afecta al 3, dando -(9) = -9. En cambio, (-3)² multiplica (-3)×(-3) = +9.",
    points: 15,
    payload: {
      statement: "La expresión (-3)² da como resultado +9.",
      correctValue: true,
      justificationOptions: [
        {
          id: "j1",
          text: "Porque la base completa es -3 y negativo por negativo es positivo.",
        },
        {
          id: "j2",
          text: "Porque cualquier número con signo menos siempre se vuelve negativo.",
        },
      ],
      correctJustificationId: "j1",
    },
  },

  // SECUNDARIA - Lección 2 (Cronometrada): Despeja X
  {
    id: "q-sec-alg2-1",
    lessonId: "les-sec-alg-2",
    orderIndex: 1,
    type: "fill_blank",
    difficulty: "intermedio",
    prompt: "Encuentra el valor de x que equilibra la ecuación:",
    contextSnippet: "3x + 5 = 20",
    hint: "Resta 5 en ambos lados y luego divide entre 3.",
    explanation: "Restamos 5: 3x = 15. Dividimos entre 3: x = 5.",
    points: 15,
    payload: {
      templateWithBlank: "x = {{blank}}",
      acceptedAnswers: ["5"],
      caseSensitive: false,
      placeholder: "Valor numérico",
    },
  },
  {
    id: "q-sec-alg2-2",
    lessonId: "les-sec-alg-2",
    orderIndex: 2,
    type: "ordering",
    difficulty: "intermedio",
    prompt: "Ordena los pasos para resolver limpiamente 2(x - 3) = 10:",
    explanation:
      "Podemos dividir ambos lados entre 2 obteniendo x - 3 = 5 y finalmente sumar 3 para hallar x = 8.",
    points: 15,
    payload: {
      items: [
        { id: "s2", label: "Simplificar a: x - 3 = 5" },
        { id: "s1", label: "Dividir ambos lados de la ecuación entre 2" },
        { id: "s3", label: "Sumar 3 en ambos lados para obtener x = 8" },
      ],
      correctOrderIds: ["s1", "s2", "s3"],
    },
  },

  // SECUNDARIA - Historia
  {
    id: "q-sec-hist-1",
    lessonId: "les-sec-hist-1",
    orderIndex: 1,
    type: "multiple_choice",
    difficulty: "intermedio",
    prompt:
      "¿Qué innovación energética impulsó el surgimiento de las primeras fábricas mecanizadas y el ferrocarril en el siglo XVIII?",
    explanation:
      "La máquina de vapor perfeccionada por James Watt permitió independizar la producción de los ríos y mecanizar el transporte.",
    points: 10,
    payload: {
      options: [
        { id: "vapor", text: "La máquina de vapor alimentada con carbón" },
        { id: "motor", text: "El motor de combustión interna a gasolina" },
        { id: "nuclear", text: "Los reactores de fisión nuclear" },
        { id: "solar", text: "Las celdas fotovoltaicas industriales" },
      ],
      correctOptionId: "vapor",
    },
  },
  {
    id: "q-sec-hist-2",
    lessonId: "les-sec-hist-1",
    orderIndex: 2,
    type: "true_false",
    difficulty: "intermedio",
    prompt: "Analiza este fenómeno demográfico del siglo XIX:",
    explanation:
      "La mecanización agrícola y la demanda de mano de obra fabril provocaron una migración masiva del campo hacia centros urbanos industriales.",
    points: 10,
    payload: {
      statement:
        "La Revolución Industrial provocó una intensa migración del campo hacia las ciudades (urbanización).",
      correctValue: true,
      justificationOptions: [
        {
          id: "h1",
          text: "Las fábricas concentraron empleos asalariados en ciudades como Mánchester.",
        },
        {
          id: "h2",
          text: "Las ciudades quedaron vacías porque todos regresaron a granjas feudales.",
        },
      ],
      correctJustificationId: "h1",
    },
  },

  // =========================================================================
  // PREPARATORIA - Física: Segunda Ley de Newton
  // =========================================================================
  {
    id: "q-prep-fis1-1",
    lessonId: "les-prep-fis-1",
    orderIndex: 1,
    type: "fill_blank",
    difficulty: "avanzado",
    prompt:
      "Un carrito de laboratorio de 4 kg experimenta una fuerza neta horizontal de 24 N sin fricción. Calcula su aceleración:",
    contextSnippet: "∑F = m · a   |   m = 4 kg,  F = 24 N",
    hint: "Despeja a = F / m.",
    explanation:
      "Despejando de la Segunda Ley de Newton: a = F / m = 24 N / 4 kg = 6 m/s².",
    points: 15,
    payload: {
      templateWithBlank: "a = {{blank}} m/s²",
      acceptedAnswers: ["6", "6.0"],
      wordBank: ["6", "96", "20", "0.16"],
      caseSensitive: false,
    },
  },
  {
    id: "q-prep-fis1-2",
    lessonId: "les-prep-fis-1",
    orderIndex: 2,
    type: "multiple_choice",
    difficulty: "examen",
    prompt:
      "Si la fuerza resultante sobre un objeto se duplica y al mismo tiempo su masa se reduce a la mitad, ¿qué ocurre con su aceleración?",
    contextSnippet: "a₁ = F / m   →   a₂ = (2F) / (m / 2)",
    explanation:
      "Al sustituir a₂ = (2F) / (0.5m) = 4(F/m), la aceleración se cuadruplica respecto al valor inicial.",
    points: 20,
    payload: {
      options: [
        { id: "x4", text: "Se cuadruplica (4a)" },
        {
          id: "same",
          text: "Permanece constante (a)",
          feedbackTag: "Dividir entre 1/2 equivale a multiplicar por 2.",
        },
        { id: "x2", text: "Se duplica (2a)" },
        { id: "half", text: "Disminuye a la mitad (0.5a)" },
      ],
      correctOptionId: "x4",
    },
  },
  {
    id: "q-prep-fis1-3",
    lessonId: "les-prep-fis-1",
    orderIndex: 3,
    type: "true_false",
    difficulty: "avanzado",
    prompt: "Evalúa este principio clásico de la mecánica newtoniana:",
    explanation:
      "Por la Primera y Segunda Ley de Newton, si ∑F = 0 entonces a = 0: el cuerpo puede estar en reposo O moviéndose a velocidad constante (MRU).",
    points: 15,
    payload: {
      statement:
        "Si la fuerza neta sobre una sonda espacial es exactamente 0 N, obligatoriamente debe estar detenida (velocidad cero).",
      correctValue: false,
      justificationOptions: [
        {
          id: "n1",
          text: "Falso: también puede desplazarse en línea recta con velocidad constante.",
        },
        {
          id: "n2",
          text: "Verdadero: sin fuerza continua ningún objeto conserva velocidad.",
        },
      ],
      correctJustificationId: "n1",
    },
  },
  {
    id: "q-prep-fis1-4",
    lessonId: "les-prep-fis-1",
    orderIndex: 4,
    type: "ordering",
    difficulty: "avanzado",
    prompt:
      "Ordena el método sistemático para resolver un problema de dinámica con bloques:",
    explanation:
      "Aislar el cuerpo y trazar su DCL antes de escribir ecuaciones evita omitir fuerzas normales, tensiones o rozamiento.",
    points: 15,
    payload: {
      items: [
        { id: "dcl", label: "Dibujar el Diagrama de Cuerpo Libre (DCL) aislando el objeto" },
        { id: "ejes", label: "Elegir ejes coordenados y descomponer vectores de fuerza" },
        { id: "sum", label: "Plantear ∑Fx = m·ax y ∑Fy = m·ay" },
        { id: "sol", label: "Sustituir datos en unidades SI y despejar la incógnita" },
      ],
      correctOrderIds: ["dcl", "ejes", "sum", "sol"],
    },
  },

  // PREPARATORIA - Lección 2: Caída Libre
  {
    id: "q-prep-fis2-1",
    lessonId: "les-prep-fis-2",
    orderIndex: 1,
    type: "multiple_choice",
    difficulty: "avanzado",
    prompt:
      "En ausencia de resistencia del aire, se dejan caer simultáneamente una esfera de acero de 5 kg y una pluma desde la misma altura. ¿Cuál llega primero al suelo?",
    explanation:
      "En el vacío todos los cuerpos experimentan la misma aceleración gravitacional g ≈ 9.81 m/s², independientemente de su masa.",
    points: 15,
    payload: {
      options: [
        { id: "ambas", text: "Ambas tocan el suelo exactamente al mismo tiempo" },
        { id: "acero", text: "La esfera de acero por tener mayor inercia" },
        { id: "pluma", text: "La pluma por tener menor peso" },
      ],
      correctOptionId: "ambas",
    },
  },

  // PREPARATORIA - Argumentación
  {
    id: "q-prep-red-1",
    lessonId: "les-prep-red-1",
    orderIndex: 1,
    type: "multiple_choice",
    difficulty: "intermedio",
    prompt:
      "Identifica la falacia en el enunciado: «No debemos escuchar el análisis climático de este científico porque viste de forma desordenada».",
    explanation:
      "La falacia Ad Hominem ataca rasgos personales del interlocutor en vez de refutar sus datos o premisas.",
    points: 15,
    payload: {
      options: [
        { id: "adhominem", text: "Ad Hominem (ataque a la persona)" },
        { id: "paja", text: "Hombre de paja" },
        { id: "falsa", text: "Falsa dicotomía" },
        { id: "autoridad", text: "Ad Verecundiam (apelación a la autoridad)" },
      ],
      correctOptionId: "adhominem",
    },
  },
  {
    id: "q-prep-red-2",
    lessonId: "les-prep-red-1",
    orderIndex: 2,
    type: "fill_blank",
    difficulty: "intermedio",
    prompt: "Completa el concepto clave de un ensayo argumentativo:",
    explanation:
      "La tesis es la postura afirmativa o proposición central que el autor defiende mediante evidencias a lo largo del texto.",
    points: 15,
    payload: {
      templateWithBlank:
        "La postura central que un ensayo busca demostrar con evidencias se denomina {{blank}}.",
      acceptedAnswers: ["tesis"],
      wordBank: ["tesis", "anécdota", "bibliografía", "epílogo"],
      caseSensitive: false,
    },
  },

  // =========================================================================
  // UNIVERSIDAD - Algoritmos: Complejidad Big-O en Código Real
  // =========================================================================
  {
    id: "q-uni-algo1-1",
    lessonId: "les-uni-algo-1",
    orderIndex: 1,
    type: "multiple_choice",
    difficulty: "avanzado",
    prompt:
      "¿Cuál es la complejidad temporal en el peor caso de buscar un elemento en un arreglo ORDENADO de n elementos usando Búsqueda Binaria?",
    contextSnippet: "while (low <= high) { mid = (low + high) >>> 1; ... }",
    hint: "En cada iteración descartas exactamente la mitad del espacio de búsqueda.",
    explanation:
      "Dividir repetidamente el espacio de tamaño n entre 2 requiere como máximo ⌊log₂(n)⌋ + 1 comparaciones, es decir O(log n).",
    points: 20,
    payload: {
      options: [
        { id: "ologn", text: "O(log n)" },
        { id: "on", text: "O(n)" },
        { id: "onlogn", text: "O(n log n)" },
        { id: "o1", text: "O(1)" },
      ],
      correctOptionId: "ologn",
    },
  },
  {
    id: "q-uni-algo1-2",
    lessonId: "les-uni-algo-1",
    orderIndex: 2,
    type: "ordering",
    difficulty: "avanzado",
    prompt:
      "Ordena las siguientes cotas de complejidad temporal de la MÁS EFICIENTE (crece más lento) a la MENOS EFICIENTE cuando n → ∞:",
    explanation:
      "Para n grande se cumple estrictamente: O(1) < O(log n) < O(n) < O(n log n) < O(n²).",
    points: 20,
    payload: {
      items: [
        { id: "on2", label: "O(n²) — Doble bucle anidado completo" },
        { id: "o1", label: "O(1) — Acceso directo por índice o Hash promedio" },
        { id: "onlogn", label: "O(n log n) — MergeSort / TimSort" },
        { id: "ologn", label: "O(log n) — Búsqueda binaria" },
      ],
      correctOrderIds: ["o1", "ologn", "onlogn", "on2"],
    },
  },
  {
    id: "q-uni-algo1-3",
    lessonId: "les-uni-algo-1",
    orderIndex: 3,
    type: "true_false",
    difficulty: "examen",
    prompt: "Analiza la relación entre complejidad temporal y espacial:",
    explanation:
      "En una tabla hash con malas funciones de dispersión o ataques de colisión, todos los elementos caen en el mismo bucket degradando la búsqueda a O(n).",
    points: 20,
    payload: {
      statement:
        "Una tabla hash garantiza tiempo O(1) estricto incluso en el peor caso teórico con colisiones arbitrarias.",
      correctValue: false,
      justificationOptions: [
        {
          id: "u1",
          text: "Falso: O(1) es en caso promedio; con colisiones masivas el peor caso degrada a O(n).",
        },
        {
          id: "u2",
          text: "Verdadero: las tablas hash jamás sufren colisiones de llaves.",
        },
      ],
      correctJustificationId: "u1",
    },
  },
  {
    id: "q-uni-algo1-4",
    lessonId: "les-uni-algo-1",
    orderIndex: 4,
    type: "fill_blank",
    difficulty: "avanzado",
    prompt:
      "Simplifica la expresión polinómica 3n² + 150n + 9000 a su orden asintótico Big-O dominante:",
    hint: "Descarta constantes multiplicativas y términos de menor grado.",
    explanation:
      "Cuando n tiende a infinito, el término cuadrático domina sobre 150n y 9000, resultando en O(n^2) u O(n²).",
    points: 20,
    payload: {
      templateWithBlank: "La cota ajustada es {{blank}}",
      acceptedAnswers: ["O(n²)", "O(n^2)", "n^2", "n²"],
      wordBank: ["O(n²)", "O(n)", "O(3n²)", "O(n³)"],
      caseSensitive: false,
    },
  },

  // UNIVERSIDAD - Lección 2: Optimización con Tablas Hash
  {
    id: "q-uni-algo2-1",
    lessonId: "les-uni-algo-2",
    orderIndex: 1,
    type: "multiple_choice",
    difficulty: "examen",
    prompt:
      "Para resolver Two-Sum (encontrar dos índices cuyos valores sumen K en un arreglo desordenado) en una sola pasada O(n) de tiempo, ¿qué estructura auxiliar se utiliza?",
    explanation:
      "Un Hash Map guarda {valorVisto: indice}; por cada elemento x consultamos en O(1) promedio si existe (K - x) en el mapa.",
    points: 20,
    payload: {
      options: [
        { id: "map", text: "Un Hash Map (diccionario valor → índice) con O(n) de espacio" },
        { id: "stack", text: "Una pila LIFO sin memoria adicional O(1)" },
        { id: "queue", text: "Una cola FIFO simple" },
        { id: "bfs", text: "Un recorrido BFS sobre matriz de adyacencia O(n²)" },
      ],
      correctOptionId: "map",
    },
  },

  // UNIVERSIDAD - Finanzas: Valor Actual Neto (VAN)
  {
    id: "q-uni-fin1-1",
    lessonId: "les-uni-fin-1",
    orderIndex: 1,
    type: "fill_blank",
    difficulty: "avanzado",
    prompt:
      "Inviertes $1,000 hoy (t=0) en un proyecto que devuelve un único flujo seguro de $1,210 en t=1 año. Si la tasa de descuento exigida es k = 10% anual, calcula el VAN:",
    contextSnippet: "VAN = -I₀ + F₁ / (1 + k)¹  =  -1000 + 1210 / 1.10",
    hint: "Divide 1210 entre 1.10 y réstale la inversión inicial de 1000.",
    explanation:
      "El valor presente del flujo es 1210 / 1.10 = $1,100. Restando el desembolso inicial de $1,000 obtenemos VAN = +$100.",
    points: 20,
    payload: {
      templateWithBlank: "VAN = ${{blank}}",
      acceptedAnswers: ["100", "+100", "100.00"],
      wordBank: ["100", "210", "110", "-100"],
      caseSensitive: false,
    },
  },
  {
    id: "q-uni-fin1-2",
    lessonId: "les-uni-fin-1",
    orderIndex: 2,
    type: "true_false",
    difficulty: "avanzado",
    prompt: "Evalúa la regla de decisión financiera del Valor Actual Neto:",
    explanation:
      "Un VAN = 0 significa que el proyecto recupera exactamente el capital invertido MÁS el rendimiento exigido por la tasa de descuento k (su TIR es igual a k).",
    points: 20,
    payload: {
      statement:
        "Un proyecto con VAN = $0 destruye valor porque tiene ganancia contable nula.",
      correctValue: false,
      justificationOptions: [
        {
          id: "f1",
          text: "Falso: VAN = 0 indica que rinde exactamente la tasa mínima exigida (costo de capital k).",
        },
        {
          id: "f2",
          text: "Verdadero: solo rinde el capital sin pagar ningún interés.",
        },
      ],
      correctJustificationId: "f1",
    },
  },
];

export const EDULINGO_SEED_BUNDLE = {
  levels: ACADEMIC_LEVELS,
  subjects: SEED_SUBJECTS,
  units: SEED_UNITS,
  lessons: SEED_LESSONS,
  questions: SEED_QUESTIONS,
} as const;
