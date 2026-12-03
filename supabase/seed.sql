-- ============================================================================
-- EDULINGO - Datos Semilla Relacionales (Primaria, Secundaria, Prepa y Universidad)
-- Idempotente (ON CONFLICT DO UPDATE) para desarrollo y despliegue en Supabase
-- ============================================================================

insert into public.levels (
  id, slug, name, short_label, age_or_stage_range, pedagogical_focus,
  xp_multiplier, default_max_hearts, recommended_timer_seconds, theme, order_index
) values
  (
    'primaria', 'primaria', 'Primaria', '6–12 años', '1.º a 6.º grado',
    'Lenguaje visual claro, analogías cotidianas, ejercicios directos y refuerzo positivo constante.',
    1.00, 5, null,
    '{"accentHex":"#10b981","badgeBgClass":"bg-emerald-100","badgeTextClass":"text-emerald-800","ringClass":"ring-emerald-500","iconName":"Sparkles"}'::jsonb,
    1
  ),
  (
    'secundaria', 'secundaria', 'Secundaria', '12–15 años', '7.º a 9.º grado',
    'Conceptos intermedios, razonamiento paso a paso, pre-álgebra y retos cronometrados opcionales.',
    1.25, 5, 120,
    '{"accentHex":"#0ea5e9","badgeBgClass":"bg-sky-100","badgeTextClass":"text-sky-800","ringClass":"ring-sky-500","iconName":"Compass"}'::jsonb,
    2
  ),
  (
    'preparatoria', 'preparatoria', 'Preparatoria', '15–18 años', 'Bachillerato / Pre-universitario',
    'Álgebra simbólica, física, química, análisis crítico de textos y entrenamiento tipo examen.',
    1.50, 5, 90,
    '{"accentHex":"#8b5cf6","badgeBgClass":"bg-violet-100","badgeTextClass":"text-violet-800","ringClass":"ring-violet-500","iconName":"Atom"}'::jsonb,
    3
  ),
  (
    'universidad', 'universidad', 'Universidad', 'Superior', 'Licenciatura / Ingeniería',
    'Casos aplicados reales, rigor técnico, algoritmia, finanzas y consolidación por repaso espaciado.',
    2.00, 5, 180,
    '{"accentHex":"#f59e0b","badgeBgClass":"bg-amber-100","badgeTextClass":"text-amber-900","ringClass":"ring-amber-500","iconName":"GraduationCap"}'::jsonb,
    4
  )
on conflict (id) do update set
  name = excluded.name,
  pedagogical_focus = excluded.pedagogical_focus,
  xp_multiplier = excluded.xp_multiplier,
  theme = excluded.theme;

insert into public.subjects (
  id, level_id, slug, name, description, category, icon_name, accent_color, estimated_hours, order_index, is_published
) values
  ('subj-prim-mate', 'primaria', 'primaria-matematicas-visuales', 'Matemáticas Aventureras', 'Fracciones con pizzas, sumas rápidas y patrones geométricos explicados paso a paso.', 'matematicas', 'PieChart', '#10b981', 3.5, 1, true),
  ('subj-prim-ciencias', 'primaria', 'primaria-ciencias-naturaleza', 'Exploradores de la Naturaleza', 'Descubre el ciclo del agua, los ecosistemas y cómo funcionan las plantas.', 'ciencias', 'Leaf', '#14b8a6', 2.5, 2, true),
  ('subj-sec-algebra', 'secundaria', 'secundaria-prealgebra-logica', 'Pre-Álgebra y Retos Lógicos', 'Domina incógnitas, jerarquía de operaciones y ecuaciones lineales sin memorizar a ciegas.', 'matematicas', 'Calculator', '#0ea5e9', 4.5, 1, true),
  ('subj-sec-historia', 'secundaria', 'secundaria-historia-universal', 'Historia en Conexión', 'Comprende causas y consecuencias desde las civilizaciones antiguas hasta la era moderna.', 'humanidades', 'Globe', '#3b82f6', 3.0, 2, true),
  ('subj-prep-fisica', 'preparatoria', 'preparatoria-fisica-mecanica', 'Física: Movimiento y Fuerzas', 'Cinemática, Leyes de Newton y despeje analítico con enfoque pre-examen de admisión.', 'ciencias', 'Zap', '#8b5cf6', 6.0, 1, true),
  ('subj-prep-redaccion', 'preparatoria', 'preparatoria-argumentacion-lectura', 'Lectura Crítica y Argumentación', 'Identifica falacias lógicas, tesis centrales y estructura ensayos claros y persuasivos.', 'lenguaje', 'PenTool', '#a855f7', 4.0, 2, true),
  ('subj-uni-algoritmos', 'universidad', 'universidad-algoritmos-estructuras', 'Algoritmos y Complejidad', 'Notación Big-O, estructuras de datos, tablas hash y diseño eficiente de software.', 'tecnologia', 'Code2', '#f59e0b', 8.0, 1, true),
  ('subj-uni-finanzas', 'universidad', 'universidad-finanzas-corporativas', 'Ingeniería Financiera y Negocios', 'Valor del dinero en el tiempo, flujo de efectivo descontado (VAN/VPN) y toma de decisiones.', 'negocios', 'TrendingUp', '#eab308', 6.5, 2, true)
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description;

insert into public.units (id, subject_id, title, subtitle, learning_objective, order_index) values
  ('unit-prim-fracciones', 'subj-prim-mate', 'Unidad 1: El Mundo en Partes Iguales', 'Comprende mitades, tercios y cuartos con objetos reales', 'Identificar numerador y denominador y comparar fracciones sencillas visualmente.', 1),
  ('unit-prim-agua', 'subj-prim-ciencias', 'Unidad 1: El Viaje del Agua', 'Del océano a las nubes y de regreso', 'Reconocer las fases del ciclo hidrológico y los estados físicos del agua.', 1),
  ('unit-sec-ecuaciones', 'subj-sec-algebra', 'Unidad 1: Balanzas y Ecuaciones', 'Despeja la incógnita manteniendo el equilibrio', 'Aplicar jerarquía de operaciones y resolver ecuaciones lineales ax + b = c.', 1),
  ('unit-sec-revoluciones', 'subj-sec-historia', 'Unidad 1: Ideas que Cambiaron el Mundo', 'Ilustración y Revolución Industrial', 'Ordenar procesos históricos clave y distinguir causas económicas y sociales.', 1),
  ('unit-prep-newton', 'subj-prep-fisica', 'Unidad 1: Cinemática y Dinámica de Newton', 'Velocidad, aceleración y fuerzas resultantes', 'Modelar problemas de MRUA y aplicar F = m·a en sistemas físicos ideales.', 1),
  ('unit-prep-falacias', 'subj-prep-redaccion', 'Unidad 1: Estructura Argumentativa', 'Premisas, conclusiones y falacias frecuentes', 'Evaluar la validez lógica de un argumento y detectar falacias ad hominem o falsa dicotomía.', 1),
  ('unit-uni-bigo', 'subj-uni-algoritmos', 'Unidad 1: Complejidad Asintótica y Búsqueda', 'Escalabilidad temporal y espacial en producción', 'Analizar cotas O(1), O(log n), O(n) y O(n²) y elegir estructuras óptimas.', 1),
  ('unit-uni-van', 'subj-uni-finanzas', 'Unidad 1: Evaluación de Proyectos de Inversión', 'Tasa de descuento, interés compuesto y VAN', 'Calcular el Valor Actual Neto (VAN) e interpretar criterios de rentabilidad.', 1)
on conflict (id) do update set
  title = excluded.title,
  subtitle = excluded.subtitle;

insert into public.lessons (
  id, unit_id, slug, title, summary, order_index, prerequisite_lesson_ids,
  base_xp_reward, estimated_minutes, is_timed_challenge, time_limit_seconds
) values
  ('les-prim-frac-1', 'unit-prim-fracciones', 'partes-de-una-pizza', 'Partes de una Pizza', 'Descubre qué significan el número de arriba y el de abajo.', 1, '{}', 20, 3, false, null),
  ('les-prim-frac-2', 'unit-prim-fracciones', 'sumando-rebanadas-iguales', 'Sumando Rebanadas', 'Suma fracciones que tienen el mismo denominador.', 2, '{"les-prim-frac-1"}', 25, 4, false, null),
  ('les-prim-ciencias-1', 'unit-prim-agua', 'el-ciclo-del-agua', 'El Ciclo del Agua', 'Evaporación, condensación y precipitación explicadas fácil.', 1, '{}', 20, 3, false, null),
  ('les-sec-alg-1', 'unit-sec-ecuaciones', 'jerarquia-operaciones', 'El Orden Sí Importa', 'Paréntesis, potencias, multiplicaciones y sumas sin trampas.', 1, '{}', 25, 4, false, null),
  ('les-sec-alg-2', 'unit-sec-ecuaciones', 'reto-ecuaciones-primer-grado', 'Reto Relámpago: Despeja X', 'Resuelve ecuaciones paso a paso contra el reloj.', 2, '{"les-sec-alg-1"}', 30, 4, true, 120),
  ('les-sec-hist-1', 'unit-sec-revoluciones', 'vapor-y-fabricas', 'Vapor, Carbón y Fábricas', 'Por qué la Revolución Industrial transformó las ciudades.', 1, '{}', 25, 4, false, null),
  ('les-prep-fis-1', 'unit-prep-newton', 'segunda-ley-newton', 'Fuerza, Masa y Aceleración', 'Domina la Segunda Ley de Newton y sus unidades en el SI.', 1, '{}', 30, 5, true, 90),
  ('les-prep-fis-2', 'unit-prep-newton', 'graficas-velocidad-tiempo', 'Aceleración y Caída Libre', 'Interpreta cambios de velocidad y gravedad terrestre.', 2, '{"les-prep-fis-1"}', 35, 5, false, null),
  ('les-prep-red-1', 'unit-prep-falacias', 'detectando-falacias', 'Detector de Falacias', 'Distingue argumentos sólidos de trampas retóricas comunes.', 1, '{}', 30, 4, false, null),
  ('les-uni-algo-1', 'unit-uni-bigo', 'complejidad-big-o-esencial', 'Complejidad Big-O en Código Real', 'Evalúa bucles anidados, búsqueda binaria y accesos en Hash Map.', 1, '{}', 40, 6, false, null),
  ('les-uni-algo-2', 'unit-uni-bigo', 'optimizacion-con-tablas-hash', 'De O(n²) a O(n) con Hashing', 'Caso técnico: optimización del problema Two-Sum y colisiones.', 2, '{"les-uni-algo-1"}', 45, 6, true, 180),
  ('les-uni-fin-1', 'unit-uni-van', 'valor-actual-neto-van', 'Valor del Dinero en el Tiempo y VAN', 'Descuenta flujos futuros y decide si un proyecto crea valor.', 1, '{}', 40, 6, false, null)
on conflict (id) do update set
  title = excluded.title,
  prerequisite_lesson_ids = excluded.prerequisite_lesson_ids;

insert into public.questions (
  id, lesson_id, order_index, type, difficulty, prompt, context_snippet, hint, explanation, points, payload
) values
  (
    'q-prim-frac1-1', 'les-prim-frac-1', 1, 'multiple_choice', 'basico',
    'Si cortamos una pizza en 4 rebanadas iguales y te comes 1 rebanada, ¿qué fracción comiste?',
    null, 'El número de abajo indica el total de rebanadas iguales.',
    '¡Exacto! El denominador (4) muestra las partes totales y el numerador (1) la rebanada que comiste: 1/4.', 10,
    '{"options":[{"id":"opt-a","text":"1/4 (un cuarto)"},{"id":"opt-b","text":"4/1 (cuatro enteros)","feedbackTag":"Invertiste las partes con el total."},{"id":"opt-c","text":"1/2 (un medio)"},{"id":"opt-d","text":"3/4 (tres cuartos)"}],"correctOptionId":"opt-a"}'::jsonb
  ),
  (
    'q-prim-frac1-2', 'les-prim-frac-1', 2, 'fill_blank', 'basico',
    'Completa el nombre de la parte de abajo de una fracción:',
    null, 'Empieza con ''deno...'' e indica en cuántas partes se divide el entero.',
    'El denominador nos dice en cuántas partes iguales se dividió el entero, mientras que el numerador indica cuántas tomamos.', 10,
    '{"templateWithBlank":"En la fracción 3/5, el número 5 se llama {{blank}}.","acceptedAnswers":["denominador"],"wordBank":["denominador","numerador","entero","doble"],"caseSensitive":false}'::jsonb
  ),
  (
    'q-sec-alg1-1', 'les-sec-alg-1', 1, 'multiple_choice', 'intermedio',
    '¿Cuál es el resultado correcto de la expresión: 4 + 3 × 5?',
    '4 + 3 × 5 = ?', 'Las multiplicaciones se resuelven antes que las sumas.',
    'Por jerarquía de operaciones, primero calculamos 3 × 5 = 15, y después sumamos 4 + 15 = 19.', 10,
    '{"options":[{"id":"opt-19","text":"19"},{"id":"opt-35","text":"35","feedbackTag":"Sumaste 4 + 3 primero; recuerda multiplicar antes."},{"id":"opt-12","text":"12"},{"id":"opt-23","text":"23"}],"correctOptionId":"opt-19"}'::jsonb
  ),
  (
    'q-prep-fis1-1', 'les-prep-fis-1', 1, 'fill_blank', 'avanzado',
    'Un carrito de laboratorio de 4 kg experimenta una fuerza neta horizontal de 24 N sin fricción. Calcula su aceleración:',
    '∑F = m · a   |   m = 4 kg,  F = 24 N', 'Despeja a = F / m.',
    'Despejando de la Segunda Ley de Newton: a = F / m = 24 N / 4 kg = 6 m/s².', 15,
    '{"templateWithBlank":"a = {{blank}} m/s²","acceptedAnswers":["6","6.0"],"wordBank":["6","96","20","0.16"],"caseSensitive":false}'::jsonb
  ),
  (
    'q-uni-algo1-1', 'les-uni-algo-1', 1, 'multiple_choice', 'avanzado',
    '¿Cuál es la complejidad temporal en el peor caso de buscar un elemento en un arreglo ORDENADO de n elementos usando Búsqueda Binaria?',
    'while (low <= high) { mid = (low + high) >>> 1; ... }', 'En cada iteración descartas exactamente la mitad del espacio de búsqueda.',
    'Dividir repetidamente el espacio de tamaño n entre 2 requiere como máximo ⌊log₂(n)⌋ + 1 comparaciones, es decir O(log n).', 20,
    '{"options":[{"id":"ologn","text":"O(log n)"},{"id":"on","text":"O(n)"},{"id":"onlogn","text":"O(n log n)"},{"id":"o1","text":"O(1)"}],"correctOptionId":"ologn"}'::jsonb
  ),
  (
    'q-uni-algo1-2', 'les-uni-algo-1', 2, 'ordering', 'avanzado',
    'Ordena las siguientes cotas de complejidad temporal de la MÁS EFICIENTE a la MENOS EFICIENTE cuando n → ∞:',
    null, null,
    'Para n grande se cumple estrictamente: O(1) < O(log n) < O(n) < O(n log n) < O(n²).', 20,
    '{"items":[{"id":"on2","label":"O(n²) — Doble bucle anidado completo"},{"id":"o1","label":"O(1) — Acceso directo por índice o Hash promedio"},{"id":"onlogn","label":"O(n log n) — MergeSort / TimSort"},{"id":"ologn","label":"O(log n) — Búsqueda binaria"}],"correctOrderIds":["o1","ologn","onlogn","on2"]}'::jsonb
  )
on conflict (id) do update set
  prompt = excluded.prompt,
  payload = excluded.payload;
