"use client";

import React, { useMemo } from "react";
import type { ExerciseType, Subject } from "@/types/edulingo";

interface ExerciseIllustrationProps {
  prompt: string;
  exerciseType: ExerciseType;
  subject?: Pick<
    Subject,
    "name" | "iconName" | "colorHex" | "levelSlug" | "careerSlug"
  >;
}

type SectionedTheme =
  // Primaria (6-12 años)
  | "pri_fractions"
  | "pri_math"
  | "pri_shapes"
  | "pri_clock"
  | "pri_charts"
  | "pri_space"
  | "pri_arts"
  | "pri_robot"
  | "pri_nature"
  | "pri_language"
  | "pri_geo"
  | "pri_default"
  // Secundaria (12-15 años)
  | "sec_algebra"
  | "sec_geometry"
  | "sec_science"
  | "sec_history"
  | "sec_language"
  | "sec_default"
  // Preparatoria (15-18 años)
  | "pre_calculus"
  | "pre_physics"
  | "pre_chemistry"
  | "pre_biology"
  | "pre_humanities"
  | "pre_default"
  // Universidad - Ingeniería en Computación
  | "comp_algorithms"
  | "comp_database"
  | "comp_network"
  | "comp_security"
  | "comp_default"
  // Universidad - Lic. en Administración de Empresas
  | "admin_finance"
  | "admin_strategy"
  | "admin_market"
  | "admin_org"
  | "admin_default";

function resolveSectionedTheme(
  prompt: string,
  exerciseType: ExerciseType,
  subject?: ExerciseIllustrationProps["subject"]
): { theme: SectionedTheme; label: string; levelBadge: string } {
  const text = `${subject?.name ?? ""} ${prompt}`.toLowerCase();
  const level = subject?.levelSlug ?? "primaria";
  const career = subject?.careerSlug;

  if (level === "primaria") {
    const levelBadge = "Primaria · Apoyo visual";
    if (/fracci|numerador|denominador|rebanada|mitad|medio|cuarto|tercio|1\/2|1\/4|3\/5|entero/.test(text)) {
      return { theme: "pri_fractions", label: "Pizza y barra de fracciones para contar partes", levelBadge };
    }
    if (/reloj|manecilla|minuto|calendario|bisiesto|semana|década|siglo|horario|tiempo|peso|litro|kilogramo|metro/.test(text)) {
      return { theme: "pri_clock", label: "Reloj, horas y medidas cotidianas", levelBadge };
    }
    if (/geometr|figura|polígono|cuerpo|cubo|esfera|cilindro|cono|prisma|triángulo|cuadrado|círculo|arista|perímetro|simetría/.test(text)) {
      return { theme: "pri_shapes", label: "Figuras y cuerpos geométricos coloridos", levelBadge };
    }
    if (/probabilidad|dado|moneda|suerte|azar|gráfica de barras|encuesta|moda|frecuencia/.test(text)) {
      return { theme: "pri_charts", label: "Dado de juego y gráfica de barras simple", levelBadge };
    }
    if (/astronom|planeta|sistema solar|luna|estrella|eclipse|sol/.test(text)) {
      return { theme: "pri_space", label: "Nuestro Sistema Solar: Sol, Tierra y Luna", levelBadge };
    }
    if (/arte|color|pintura|textura|dibujo|música|ritmo|melodía|nota|instrumento/.test(text)) {
      return { theme: "pri_arts", label: "Colores, dibujo y ritmo musical", levelBadge };
    }
    if (/robótica|robot|bucle|sensor|seguridad digital|contraseña|internet|comput/.test(text)) {
      return { theme: "pri_robot", label: "Pasos sencillos de tecnología y robótica", levelBadge };
    }
    if (/suma|resta|multiplic|divisi|reparto|número|decimal|dinero|moneda|ahorro|finanzas|patr|secuencia|decena|centena|calcul/.test(text)) {
      return { theme: "pri_math", label: "Recta numérica y saltos para contar fácil", levelBadge };
    }
    if (/agua|lluvia|planta|animal|naturaleza|ecosistema|cuerpo|salud|nutrición|ecología|recicl|energía|experimento|flora|fauna|fotosíntesis/.test(text)) {
      return { theme: "pri_nature", label: "Naturaleza, ciencia y cuidado del planeta", levelBadge };
    }
    if (/letra|sílaba|cuento|lectura|ortografía|verbo|sustantivo|oración|palabra|español|inglés|mitología|leyenda|rima|redacción|gramática/.test(text)) {
      return { theme: "pri_language", label: "Cuaderno de lectura, palabras y cuentos", levelBadge };
    }
    if (/tierra|mapa|continente|país|historia|civiliz|invento|vial|semáforo|brújula|coordenada|geograf/.test(text)) {
      return { theme: "pri_geo", label: "Planeta Tierra, mapas y brújula", levelBadge };
    }
    return { theme: "pri_default", label: "Pizarrón escolar paso a paso", levelBadge };
  }

  if (level === "secundaria") {
    const levelBadge = "Secundaria · Esquema";
    if (/ecuaci|álgebra|incógnita|variable|proporc|regla de tres|porcentaje|razón|fracci|entero/.test(text) || subject?.iconName === "Calculator" || subject?.iconName === "PieChart") {
      return { theme: "sec_algebra", label: "Balanza de igualdad y proporción numérica", levelBadge };
    }
    if (/triángul|ángulo|área|perímetro|círculo|polígono|pitágor|geometr|volumen/.test(text)) {
      return { theme: "sec_geometry", label: "Trazos y medidas geométricas", levelBadge };
    }
    if (/célula|átomo|fuerza|energía|química|física|biología|materia|mezcla|electric|ecosistema/.test(text) || subject?.iconName === "Leaf" || subject?.iconName === "Atom") {
      return { theme: "sec_science", label: "Laboratorio de ciencias y célula escolar", levelBadge };
    }
    if (/historia|revolución|independencia|civilización|geograf|cívica|constitución|estado/.test(text) || subject?.iconName === "Globe" || subject?.iconName === "Compass") {
      return { theme: "sec_history", label: "Línea del tiempo y contexto histórico", levelBadge };
    }
    if (/gramática|redacción|literatura|inglés|english|ensayo|texto|comunicación|verbo/.test(text) || subject?.iconName === "BookText" || subject?.iconName === "Languages") {
      return { theme: "sec_language", label: "Análisis de oración y vocabulario", levelBadge };
    }
    return { theme: "sec_default", label: "Mapa conceptual de apoyo", levelBadge };
  }

  if (level === "preparatoria") {
    const levelBadge = "Preparatoria · Analítico";
    if (/cálculo|derivada|integral|límite|función|trigonomet|seno|coseno|logaritmo|matriz|probabilidad|estadíst/.test(text) || subject?.iconName === "Sigma" || subject?.iconName === "Calculator") {
      return { theme: "pre_calculus", label: "Curva, tangente y análisis funcional", levelBadge };
    }
    if (/física|vector|cinemática|dinámica|termodinámica|electromagnet|óptica|onda|circuito|newton/.test(text) || subject?.iconName === "Atom") {
      return { theme: "pre_physics", label: "Diagrama de vectores y fuerzas físicas", levelBadge };
    }
    if (/química|estequiomet|mol|enlace|orgánica|ph|ácido|base|reacción|tabla periódica/.test(text) || subject?.iconName === "FlaskConical") {
      return { theme: "pre_chemistry", label: "Estructura molecular y escala química", levelBadge };
    }
    if (/adn|genética|biología|célula|metabolismo|evolución|ecología/.test(text) || subject?.iconName === "Dna" || subject?.iconName === "Leaf") {
      return { theme: "pre_biology", label: "Doble hélice genética y biología molecular", levelBadge };
    }
    if (/filosofía|lógica|ética|argument|literatura|historia|derecho|sociología|economía|psicología/.test(text)) {
      return { theme: "pre_humanities", label: "Estructura argumentativa: tesis y evidencia", levelBadge };
    }
    return { theme: "pre_default", label: "Esquema analítico pre-universitario", levelBadge };
  }

  // Universidad
  if (career === "administracion-empresas") {
    const levelBadge = "Universidad · Administración";
    if (/finanza|contab|balance|estado de resultados|van|tir|costo|presupuesto|inversión|impuesto|capital|activo|pasivo/.test(text) || subject?.iconName === "BarChart3") {
      return { theme: "admin_finance", label: "Balance contable y flujo financiero", levelBadge };
    }
    if (/estrateg|foda|planeación|competitiv|proyecto|innovación|calidad|diagnóstico/.test(text)) {
      return { theme: "admin_strategy", label: "Matriz FODA y análisis estratégico", levelBadge };
    }
    if (/mercado|marketing|oferta|demanda|precio|consumidor|venta|economía|comercio/.test(text) || subject?.iconName === "TrendingUp") {
      return { theme: "admin_market", label: "Curvas de oferta, demanda y equilibrio", levelBadge };
    }
    if (/organiza|liderazgo|recursos humanos|talento|operación|logística|cadena|proceso/.test(text)) {
      return { theme: "admin_org", label: "Organigrama y ciclo de gestión PDCA", levelBadge };
    }
    return { theme: "admin_default", label: "Tablero ejecutivo de indicadores (KPI)", levelBadge };
  }

  // Universidad - Ingeniería en Computación (por defecto en universidad)
  const levelBadge = "Universidad · Ing. Computación";
  if (/algoritmo|complejidad|estructura|árbol|grafo|pila|cola|ordenamiento|compilador|autómata|discreta|recurs/.test(text)) {
    return { theme: "comp_algorithms", label: "Árbol binario, nodos y complejidad", levelBadge };
  }
  if (/base de datos|sql|relacional|tabla|consulta|índice|nosql|normalización|transacción/.test(text) || subject?.iconName === "Database") {
    return { theme: "comp_database", label: "Modelo relacional (PK → FK) y consultas", levelBadge };
  }
  if (/red|protocolo|tcp|ip|http|api|microservicio|nube|cloud|sistema operativo|arquitectura|distribuido/.test(text)) {
    return { theme: "comp_network", label: "Arquitectura cliente-servidor y capas", levelBadge };
  }
  if (/seguridad|criptograf|hash|cifrado|vulnerabilidad|autenticación|firewall|ciber/.test(text)) {
    return { theme: "comp_security", label: "Cifrado, autenticación y seguridad", levelBadge };
  }
  return {
    theme: exerciseType === "ordering" ? "comp_algorithms" : "comp_default",
    label: "Pipeline de ingeniería de software",
    levelBadge,
  };
}

/**
 * Ilustración SVG seccionada por nivel académico (Primaria, Secundaria,
 * Preparatoria y Universidad por carrera), ajustada al tamaño del ejercicio.
 */
export function ExerciseIllustration({
  prompt,
  exerciseType,
  subject,
}: ExerciseIllustrationProps) {
  const accent = subject?.colorHex ?? "#10b981";
  const { theme, label, levelBadge } = useMemo(
    () => resolveSectionedTheme(prompt, exerciseType, subject),
    [prompt, exerciseType, subject]
  );

  return (
    <figure className="mt-4 w-full overflow-hidden rounded-2xl border-2 border-slate-100 bg-gradient-to-br from-slate-50 via-white to-emerald-50/35 p-3 sm:p-3.5">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide text-slate-600">
          {levelBadge}
        </span>
        <span className="truncate text-[10px] font-bold text-slate-400">
          {subject?.name ?? ""}
        </span>
      </div>

      <div className="mx-auto flex h-28 sm:h-32 w-full max-w-md items-center justify-center">
        <svg viewBox="0 0 360 120" className="h-full w-full" role="img" aria-label={label}>
          {/* ================= PRIMARIA ================= */}
          {theme === "pri_fractions" && (
            <g>
              <circle cx="88" cy="60" r="42" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3.5" />
              <path d="M88 60 L88 18 A42 42 0 1 1 46 60 Z" fill="#FB923C" />
              <circle cx="72" cy="40" r="4" fill="#DC2626" />
              <circle cx="106" cy="45" r="4" fill="#DC2626" />
              <circle cx="102" cy="76" r="4" fill="#DC2626" />
              <line x1="88" y1="18" x2="88" y2="102" stroke="#FFFFFF" strokeWidth="2.5" />
              <line x1="46" y1="60" x2="130" y2="60" stroke="#FFFFFF" strokeWidth="2.5" />
              <rect x="164" y="30" width="160" height="30" rx="10" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="164" y="30" width="120" height="30" rx="10" fill="#10B981" />
              <line x1="204" y1="30" x2="204" y2="60" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="244" y1="30" x2="244" y2="60" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="284" y1="30" x2="284" y2="60" stroke="#0F172A" strokeOpacity="0.2" strokeWidth="2" />
              <text x="244" y="82" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">3 de 4 partes = 3/4</text>
              <text x="244" y="98" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">Partes pintadas / total</text>
            </g>
          )}

          {theme === "pri_math" && (
            <g>
              <line x1="36" y1="68" x2="324" y2="68" stroke="#059669" strokeWidth="3.5" strokeLinecap="round" />
              {[0, 1, 2, 3, 4, 5].map((n) => {
                const x = 56 + n * 50;
                return (
                  <g key={n}>
                    <line x1={x} y1="60" x2={x} y2="76" stroke="#059669" strokeWidth="3" />
                    <text x={x} y="94" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">{n}</text>
                  </g>
                );
              })}
              <path d="M56 60 Q106 24 156 60" fill="none" stroke="#F59E0B" strokeWidth="3" strokeDasharray="5 3" />
              <path d="M156 60 Q206 24 256 60" fill="none" stroke="#3B82F6" strokeWidth="3" strokeDasharray="5 3" />
              <circle cx="256" cy="68" r="7" fill="#3B82F6" />
              <text x="180" y="24" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="800">¡Saltamos en la recta numérica!</text>
            </g>
          )}

          {theme === "pri_nature" && (
            <g>
              <circle cx="64" cy="34" r="17" fill="#FDE047" stroke="#F59E0B" strokeWidth="2.5" />
              <path d="M132 46 H188 A14 14 0 0 0 188 22 A18 18 0 0 0 152 18 A14 14 0 0 0 132 46 Z" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
              <line x1="148" y1="54" x2="144" y2="68" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
              <line x1="168" y1="54" x2="164" y2="68" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
              <rect x="40" y="88" width="166" height="16" rx="8" fill="#7DD3FC" />
              <path d="M254 96 C254 58 286 36 312 36 C312 72 284 96 254 96 Z" fill="#34D399" stroke="#059669" strokeWidth="2.5" />
              <line x1="254" y1="96" x2="296" y2="52" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
            </g>
          )}

          {theme === "pri_language" && (
            <g>
              <path d="M48 30 Q92 22 118 34 V92 Q92 82 48 90 Z" fill="#FFFFFF" stroke="#10B981" strokeWidth="2.5" />
              <path d="M188 30 Q144 22 118 34 V92 Q144 82 188 90 Z" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
              <text x="83" y="64" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="800">A · E · I</text>
              <text x="153" y="64" textAnchor="middle" fill="#059669" fontSize="14" fontWeight="800">O · U</text>
              <rect x="214" y="34" width="112" height="48" rx="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="270" y="57" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="800">Lectura clara</text>
              <text x="270" y="73" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">Palabras e ideas</text>
            </g>
          )}

          {theme === "pri_geo" && (
            <g>
              <circle cx="104" cy="60" r="38" fill="#BAE6FD" stroke="#0284C7" strokeWidth="3" />
              <path d="M84 36 Q104 42 98 58 Q88 68 78 54 Z" fill="#34D399" />
              <path d="M114 50 Q130 56 126 76 Q114 82 108 66 Z" fill="#34D399" />
              <circle cx="256" cy="60" r="34" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="256" y="38" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="800">N</text>
              <text x="256" y="89" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="800">S</text>
              <text x="231" y="64" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="800">O</text>
              <text x="281" y="64" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="800">E</text>
              <polygon points="256,43 261,60 256,77 251,60" fill="#EF4444" />
            </g>
          )}

          {theme === "pri_default" && (
            <g>
              <rect x="46" y="20" width="268" height="80" rx="16" fill="#065F46" stroke="#D97706" strokeWidth="4" />
              <text x="180" y="54" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">1. Lee  →  2. Piensa  →  3. Elige</text>
              <text x="180" y="76" textAnchor="middle" fill="#A7F3D0" fontSize="11" fontWeight="700">¡Paso a paso lo vas a lograr!</text>
            </g>
          )}

          {theme === "pri_shapes" && (
            <g>
              <rect x="44" y="34" width="52" height="52" rx="8" fill="#34D399" stroke="#059669" strokeWidth="3" />
              <polygon points="154,32 122,86 186,86" fill="#FDE047" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
              <circle cx="234" cy="60" r="26" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3" />
              <polygon points="296,34 324,46 324,78 296,90 272,78 272,46" fill="#FDBA74" stroke="#EA580C" strokeWidth="2.5" />
              <line x1="296" y1="58" x2="296" y2="90" stroke="#EA580C" strokeWidth="2" />
              <line x1="296" y1="58" x2="324" y2="46" stroke="#EA580C" strokeWidth="2" />
              <line x1="296" y1="58" x2="272" y2="46" stroke="#EA580C" strokeWidth="2" />
            </g>
          )}

          {theme === "pri_clock" && (
            <g>
              <circle cx="106" cy="60" r="40" fill="#FFFFFF" stroke="#059669" strokeWidth="4" />
              <circle cx="106" cy="60" r="4" fill="#0F172A" />
              <line x1="106" y1="60" x2="106" y2="34" stroke="#0F172A" strokeWidth="3" strokeLinecap="round" />
              <line x1="106" y1="60" x2="132" y2="60" stroke="#F59E0B" strokeWidth="3.5" strokeLinecap="round" />
              <text x="106" y="29" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="800">12</text>
              <text x="138" y="63" textAnchor="middle" fill="#64748B" fontSize="9" fontWeight="800">3</text>
              <rect x="184" y="28" width="134" height="64" rx="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="251" y="56" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">Horas y Medidas</text>
              <text x="251" y="75" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">Reloj · Calendario · Peso</text>
            </g>
          )}

          {theme === "pri_charts" && (
            <g>
              <rect x="52" y="34" width="52" height="52" rx="12" fill="#FFFFFF" stroke="#0F172A" strokeWidth="3" />
              <circle cx="66" cy="48" r="4" fill="#0F172A" />
              <circle cx="90" cy="48" r="4" fill="#0F172A" />
              <circle cx="78" cy="60" r="4" fill="#0F172A" />
              <circle cx="66" cy="72" r="4" fill="#0F172A" />
              <circle cx="90" cy="72" r="4" fill="#0F172A" />
              <rect x="148" y="66" width="28" height="30" rx="6" fill="#FDBA74" />
              <rect x="188" y="42" width="28" height="54" rx="6" fill="#34D399" />
              <rect x="228" y="54" width="28" height="42" rx="6" fill="#60A5FA" />
              <rect x="268" y="26" width="28" height="70" rx="6" fill="#FBBF24" />
            </g>
          )}

          {theme === "pri_space" && (
            <g>
              <rect x="26" y="14" width="308" height="92" rx="16" fill="#0F172A" />
              <circle cx="76" cy="60" r="24" fill="#FACC15" />
              <ellipse cx="184" cy="60" rx="76" ry="26" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="4 3" />
              <circle cx="176" cy="60" r="14" fill="#38BDF8" />
              <path d="M170 52 Q180 56 176 66 Q168 68 166 58 Z" fill="#34D399" />
              <circle cx="242" cy="46" r="8" fill="#E2E8F0" />
              <circle cx="294" cy="34" r="2.5" fill="#FDE047" />
              <circle cx="312" cy="76" r="2" fill="#FFFFFF" />
            </g>
          )}

          {theme === "pri_arts" && (
            <g>
              <circle cx="88" cy="60" r="38" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="3" />
              <circle cx="74" cy="44" r="9" fill="#EF4444" />
              <circle cx="104" cy="44" r="9" fill="#3B82F6" />
              <circle cx="74" cy="74" r="9" fill="#FACC15" />
              <circle cx="104" cy="74" r="9" fill="#10B981" />
              <rect x="168" y="30" width="148" height="60" rx="14" fill="#FCE7F3" stroke="#EC4899" strokeWidth="2.5" />
              <text x="242" y="58" textAnchor="middle" fill="#9D174D" fontSize="14" fontWeight="800">♪ Arte y Música ♫</text>
              <text x="242" y="76" textAnchor="middle" fill="#BE185D" fontSize="10" fontWeight="700">Colores, ritmo y creatividad</text>
            </g>
          )}

          {theme === "pri_robot" && (
            <g>
              <rect x="74" y="32" width="64" height="54" rx="14" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              <line x1="106" y1="18" x2="106" y2="32" stroke="#0284C7" strokeWidth="3" />
              <circle cx="106" cy="16" r="5" fill="#FACC15" />
              <circle cx="94" cy="54" r="6" fill="#0284C7" />
              <circle cx="118" cy="54" r="6" fill="#0284C7" />
              <rect x="92" y="68" width="28" height="6" rx="3" fill="#10B981" />
              <rect x="168" y="32" width="150" height="56" rx="14" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
              <text x="243" y="56" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="800">Paso 1 → Paso 2</text>
              <text x="243" y="74" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">Robótica y cuidado digital</text>
            </g>
          )}

          {/* ================= SECUNDARIA ================= */}
          {theme === "sec_algebra" && (
            <g>
              <line x1="180" y1="24" x2="180" y2="96" stroke="#475569" strokeWidth="3.5" />
              <rect x="148" y="94" width="64" height="10" rx="5" fill="#334155" />
              <line x1="90" y1="42" x2="270" y2="42" stroke="#0EA5E9" strokeWidth="4" strokeLinecap="round" />
              <rect x="64" y="48" width="64" height="30" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <text x="96" y="67" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">2x + 4</text>
              <rect x="232" y="48" width="64" height="30" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
              <text x="264" y="67" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">= 10</text>
            </g>
          )}

          {theme === "sec_geometry" && (
            <g>
              <polygon points="62,94 62,26 164,94" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
              <rect x="62" y="82" width="12" height="12" fill="none" stroke="#0F172A" strokeWidth="2" />
              <text x="48" y="64" fill="#0F172A" fontSize="12" fontWeight="800">a</text>
              <text x="110" y="108" fill="#0F172A" fontSize="12" fontWeight="800">b</text>
              <text x="120" y="54" fill="#0284C7" fontSize="12" fontWeight="800">c</text>
              <rect x="206" y="28" width="118" height="62" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <text x="265" y="55" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">a² + b² = c²</text>
              <text x="265" y="74" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">Ángulos y medidas</text>
            </g>
          )}

          {theme === "sec_science" && (
            <g>
              <ellipse cx="108" cy="60" rx="52" ry="34" fill="#DCFCE7" stroke="#16A34A" strokeWidth="3" />
              <circle cx="108" cy="60" r="14" fill="#86EFAC" stroke="#15803D" strokeWidth="2.5" />
              <circle cx="76" cy="54" r="5" fill="#38BDF8" />
              <circle cx="140" cy="68" r="6" fill="#F59E0B" />
              <path d="M244 24 H268 L268 48 L294 92 A6 6 0 0 1 289 100 H223 A6 6 0 0 1 218 92 L244 48 Z" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" />
              <path d="M230 76 H282 L291 92 H221 Z" fill="#38BDF8" fillOpacity="0.6" />
            </g>
          )}

          {theme === "sec_history" && (
            <g>
              <line x1="48" y1="60" x2="312" y2="60" stroke="#64748B" strokeWidth="3.5" strokeLinecap="round" />
              {[
                { x: 76, label: "Causa", c: "#0EA5E9" },
                { x: 180, label: "Proceso", c: "#F59E0B" },
                { x: 284, label: "Impacto", c: "#10B981" },
              ].map((pt) => (
                <g key={pt.label}>
                  <circle cx={pt.x} cy="60" r="10" fill={pt.c} />
                  <rect x={pt.x - 36} y="22" width="72" height="22" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
                  <text x={pt.x} y="37" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">{pt.label}</text>
                </g>
              ))}
              <text x="180" y="92" textAnchor="middle" fill="#64748B" fontSize="10.5" fontWeight="700">Secuencia histórica y cívica</text>
            </g>
          )}

          {theme === "sec_language" && (
            <g>
              <rect x="34" y="36" width="88" height="44" rx="12" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <text x="78" y="62" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="800">Sujeto</text>
              <rect x="136" y="36" width="88" height="44" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              <text x="180" y="62" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="800">Verbo</text>
              <rect x="238" y="36" width="88" height="44" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <text x="282" y="62" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">Predicado</text>
            </g>
          )}

          {theme === "sec_default" && (
            <g>
              <rect x="128" y="18" width="104" height="30" rx="10" fill="#0EA5E9" />
              <text x="180" y="37" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="800">Tema Central</text>
              <line x1="180" y1="48" x2="90" y2="74" stroke="#94A3B8" strokeWidth="2.5" />
              <line x1="180" y1="48" x2="270" y2="74" stroke="#94A3B8" strokeWidth="2.5" />
              <rect x="40" y="74" width="100" height="28" rx="8" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
              <text x="90" y="92" textAnchor="middle" fill="#0F172A" fontSize="10.5" fontWeight="800">Definición</text>
              <rect x="220" y="74" width="100" height="28" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              <text x="270" y="92" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="800">Aplicación</text>
            </g>
          )}

          {/* ================= PREPARATORIA ================= */}
          {theme === "pre_calculus" && (
            <g>
              <line x1="48" y1="98" x2="188" y2="98" stroke="#64748B" strokeWidth="2" />
              <line x1="68" y1="18" x2="68" y2="108" stroke="#64748B" strokeWidth="2" />
              <path d="M70 92 Q122 86 172 24" fill="none" stroke="#8B5CF6" strokeWidth="3.5" strokeLinecap="round" />
              <line x1="94" y1="88" x2="178" y2="30" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 3" />
              <circle cx="136" cy="59" r="5" fill="#F59E0B" />
              <rect x="206" y="28" width="120" height="62" rx="14" fill="#F5F3FF" stroke="#C4B5FD" strokeWidth="2" />
              <text x="266" y="55" textAnchor="middle" fill="#5B21B6" fontSize="14" fontWeight="800">dy / dx</text>
              <text x="266" y="74" textAnchor="middle" fill="#7C3AED" fontSize="10" fontWeight="700">Razón de cambio</text>
            </g>
          )}

          {theme === "pre_physics" && (
            <g>
              <polygon points="56,96 184,96 184,42" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="2.5" />
              <rect x="114" y="42" width="26" height="18" transform="rotate(-23 114 42)" fill="#F59E0B" rx="3" />
              <line x1="126" y1="48" x2="126" y2="88" stroke="#EF4444" strokeWidth="2.5" />
              <polygon points="122,86 126,94 130,86" fill="#EF4444" />
              <rect x="210" y="28" width="116" height="62" rx="12" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <text x="268" y="55" textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">ΣF = m · a</text>
              <text x="268" y="74" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">Vectores y energía</text>
            </g>
          )}

          {theme === "pre_chemistry" && (
            <g>
              <polygon points="96,24 128,42 128,78 96,96 64,78 64,42" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="3" />
              <circle cx="96" cy="60" r="18" fill="none" stroke="#8B5CF6" strokeWidth="2" strokeDasharray="4 3" />
              <rect x="170" y="46" width="154" height="18" rx="9" fill="url(#phGrad)" />
              <defs>
                <linearGradient id="phGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#EF4444" />
                  <stop offset="50%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
              <text x="176" y="82" fill="#DC2626" fontSize="10" fontWeight="800">Ácido (0)</text>
              <text x="247" y="82" textAnchor="middle" fill="#15803D" fontSize="10" fontWeight="800">7</text>
              <text x="318" y="82" textAnchor="end" fill="#1D4ED8" fontSize="10" fontWeight="800">Base (14)</text>
            </g>
          )}

          {theme === "pre_biology" && (
            <g>
              <path d="M56 32 Q96 88 136 32 Q176 88 216 32" fill="none" stroke="#8B5CF6" strokeWidth="3.5" />
              <path d="M56 88 Q96 32 136 88 Q176 32 216 88" fill="none" stroke="#10B981" strokeWidth="3.5" />
              <line x1="96" y1="45" x2="96" y2="75" stroke="#94A3B8" strokeWidth="2.5" />
              <line x1="176" y1="45" x2="176" y2="75" stroke="#94A3B8" strokeWidth="2.5" />
              <rect x="236" y="34" width="94" height="52" rx="12" fill="#F5F3FF" stroke="#C4B5FD" strokeWidth="2" />
              <text x="283" y="58" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="800">ADN / ARN</text>
              <text x="283" y="74" textAnchor="middle" fill="#7C3AED" fontSize="9.5" fontWeight="700">Base genética</text>
            </g>
          )}

          {theme === "pre_humanities" && (
            <g>
              <rect x="34" y="36" width="86" height="46" rx="12" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="2" />
              <text x="77" y="63" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="800">Tesis</text>
              <line x1="120" y1="59" x2="140" y2="59" stroke="#64748B" strokeWidth="2.5" />
              <rect x="140" y="36" width="88" height="46" rx="12" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              <text x="184" y="63" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="800">Argumento</text>
              <line x1="228" y1="59" x2="248" y2="59" stroke="#64748B" strokeWidth="2.5" />
              <rect x="248" y="36" width="82" height="46" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <text x="289" y="63" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="800">Evidencia</text>
            </g>
          )}

          {theme === "pre_default" && (
            <g>
              <rect x="44" y="24" width="272" height="72" rx="14" fill="#F5F3FF" stroke="#8B5CF6" strokeWidth="2.5" />
              <text x="180" y="54" textAnchor="middle" fill="#4C1D95" fontSize="13.5" fontWeight="800">Análisis · Síntesis · Argumentación</text>
              <text x="180" y="75" textAnchor="middle" fill="#6D28D9" fontSize="10.5" fontWeight="700">Nivel Preparatoria</text>
            </g>
          )}

          {/* ================= UNIVERSIDAD: ING. EN COMPUTACIÓN ================= */}
          {theme === "comp_algorithms" && (
            <g>
              <circle cx="116" cy="28" r="14" fill="#4F46E5" />
              <text x="116" y="32" textAnchor="middle" fill="#FFFFFF" fontSize="10" fontWeight="800">Root</text>
              <line x1="106" y1="40" x2="72" y2="66" stroke="#64748B" strokeWidth="2" />
              <line x1="126" y1="40" x2="160" y2="66" stroke="#64748B" strokeWidth="2" />
              <circle cx="68" cy="76" r="13" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
              <text x="68" y="80" textAnchor="middle" fill="#312E81" fontSize="10" fontWeight="800">L</text>
              <circle cx="164" cy="76" r="13" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="2.5" />
              <text x="164" y="80" textAnchor="middle" fill="#312E81" fontSize="10" fontWeight="800">R</text>
              <rect x="206" y="30" width="122" height="58" rx="12" fill="#0F172A" />
              <text x="267" y="54" textAnchor="middle" fill="#34D399" fontSize="12" fontWeight="800">O(n log n)</text>
              <text x="267" y="72" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontWeight="700">Estructuras &amp; Lógica</text>
            </g>
          )}

          {theme === "comp_database" && (
            <g>
              <rect x="40" y="26" width="110" height="68" rx="10" fill="#FFFFFF" stroke="#4F46E5" strokeWidth="2.5" />
              <rect x="40" y="26" width="110" height="22" rx="8" fill="#4F46E5" />
              <text x="95" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">Tabla A (PK)</text>
              <text x="52" y="64" fill="#334155" fontSize="9.5" fontWeight="700">id : UUID</text>
              <text x="52" y="80" fill="#64748B" fontSize="9.5" fontWeight="700">nombre : TEXT</text>
              <line x1="150" y1="60" x2="206" y2="60" stroke="#F59E0B" strokeWidth="2.5" strokeDasharray="4 2" />
              <rect x="206" y="26" width="114" height="68" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
              <rect x="206" y="26" width="114" height="22" rx="8" fill="#059669" />
              <text x="263" y="41" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="800">Tabla B (FK)</text>
              <text x="218" y="64" fill="#334155" fontSize="9.5" fontWeight="700">ref_id → A.id</text>
              <text x="218" y="80" fill="#64748B" fontSize="9.5" fontWeight="700">SELECT * JOIN</text>
            </g>
          )}

          {theme === "comp_network" && (
            <g>
              <rect x="34" y="38" width="76" height="42" rx="10" fill="#EEF2FF" stroke="#6366F1" strokeWidth="2" />
              <text x="72" y="63" textAnchor="middle" fill="#312E81" fontSize="11" fontWeight="800">Cliente</text>
              <line x1="110" y1="59" x2="142" y2="59" stroke="#64748B" strokeWidth="2.5" />
              <rect x="142" y="34" width="80" height="50" rx="10" fill="#0F172A" />
              <text x="182" y="57" textAnchor="middle" fill="#38BDF8" fontSize="11" fontWeight="800">API / Red</text>
              <text x="182" y="72" textAnchor="middle" fill="#94A3B8" fontSize="9" fontWeight="700">TCP / HTTP</text>
              <line x1="222" y1="59" x2="254" y2="59" stroke="#64748B" strokeWidth="2.5" />
              <rect x="254" y="38" width="74" height="42" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <text x="291" y="63" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="800">Cloud</text>
            </g>
          )}

          {theme === "comp_security" && (
            <g>
              <path d="M98 22 L140 36 V62 C140 84 120 98 98 104 C76 98 56 84 56 62 V36 Z" fill="#EEF2FF" stroke="#4F46E5" strokeWidth="3" />
              <rect x="85" y="54" width="26" height="20" rx="4" fill="#4F46E5" />
              <path d="M90 54 V46 A8 8 0 0 1 106 46 V54" fill="none" stroke="#4F46E5" strokeWidth="3" />
              <rect x="170" y="32" width="150" height="56" rx="12" fill="#0F172A" />
              <text x="245" y="56" textAnchor="middle" fill="#FACC15" fontSize="11.5" fontWeight="800">AES · TLS · Hash</text>
              <text x="245" y="74" textAnchor="middle" fill="#94A3B8" fontSize="9.5" fontWeight="700">Integridad y acceso</text>
            </g>
          )}

          {theme === "comp_default" && (
            <g>
              <rect x="44" y="24" width="272" height="72" rx="14" fill="#0F172A" stroke="#6366F1" strokeWidth="2.5" />
              <text x="180" y="54" textAnchor="middle" fill="#34D399" fontSize="13" fontWeight="800">{"Input → [ Arquitectura / Algoritmo ] → Output"}</text>
              <text x="180" y="75" textAnchor="middle" fill="#94A3B8" fontSize="10" fontWeight="700">Ingeniería en Computación</text>
            </g>
          )}

          {/* ================= UNIVERSIDAD: LIC. EN ADMINISTRACIÓN ================= */}
          {theme === "admin_finance" && (
            <g>
              <rect x="38" y="26" width="128" height="68" rx="12" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="102" y="50" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="800">Activo = Pasivo</text>
              <text x="102" y="68" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="800">+ Capital</text>
              <rect x="184" y="26" width="138" height="68" rx="12" fill="#ECFDF5" stroke="#10B981" strokeWidth="2.5" />
              <text x="253" y="52" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="800">VAN · TIR · ROI</text>
              <text x="253" y="72" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="700">Flujo y rentabilidad</text>
            </g>
          )}

          {theme === "admin_strategy" && (
            <g>
              <rect x="48" y="20" width="126" height="36" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <text x="111" y="42" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="800">Fortalezas</text>
              <rect x="186" y="20" width="126" height="36" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <text x="249" y="42" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="800">Oportunidades</text>
              <rect x="48" y="64" width="126" height="36" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              <text x="111" y="86" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">Debilidades</text>
              <rect x="186" y="64" width="126" height="36" rx="8" fill="#FFE4E6" stroke="#F43F5E" strokeWidth="2" />
              <text x="249" y="86" textAnchor="middle" fill="#9F1239" fontSize="11" fontWeight="800">Amenazas</text>
            </g>
          )}

          {theme === "admin_market" && (
            <g>
              <line x1="56" y1="96" x2="188" y2="96" stroke="#64748B" strokeWidth="2" />
              <line x1="68" y1="20" x2="68" y2="104" stroke="#64748B" strokeWidth="2" />
              <line x1="76" y1="88" x2="174" y2="28" stroke="#10B981" strokeWidth="3" />
              <line x1="76" y1="28" x2="174" y2="88" stroke="#F59E0B" strokeWidth="3" />
              <circle cx="125" cy="58" r="5" fill="#0F172A" />
              <rect x="208" y="30" width="118" height="58" rx="12" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="2" />
              <text x="267" y="55" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="800">Equilibrio (P*, Q*)</text>
              <text x="267" y="73" textAnchor="middle" fill="#B45309" fontSize="10" fontWeight="700">Oferta vs Demanda</text>
            </g>
          )}

          {theme === "admin_org" && (
            <g>
              <rect x="130" y="18" width="100" height="28" rx="8" fill="#D97706" />
              <text x="180" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="800">Dirección</text>
              <line x1="180" y1="46" x2="180" y2="62" stroke="#64748B" strokeWidth="2" />
              <line x1="80" y1="62" x2="280" y2="62" stroke="#64748B" strokeWidth="2" />
              <rect x="38" y="68" width="84" height="30" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              <text x="80" y="87" textAnchor="middle" fill="#92400E" fontSize="10" fontWeight="800">Operaciones</text>
              <rect x="138" y="68" width="84" height="30" rx="8" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <text x="180" y="87" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="800">Talento</text>
              <rect x="238" y="68" width="84" height="30" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <text x="280" y="87" textAnchor="middle" fill="#0369A1" fontSize="10" fontWeight="800">Finanzas</text>
            </g>
          )}

          {theme === "admin_default" && (
            <g>
              <rect x="52" y="66" width="24" height="32" rx="5" fill="#CBD5E1" />
              <rect x="88" y="48" width="24" height="50" rx="5" fill="#FCD34D" />
              <rect x="124" y="30" width="24" height="68" rx="5" fill={accent} />
              <rect x="184" y="28" width="136" height="64" rx="14" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2" />
              <text x="252" y="55" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="800">Gestión &amp; KPIs</text>
              <text x="252" y="74" textAnchor="middle" fill="#B45309" fontSize="9.5" fontWeight="700">Administración de Empresas</text>
            </g>
          )}
        </svg>
      </div>
      <figcaption className="mt-1.5 text-center text-[11px] font-bold text-slate-500">
        {label}
      </figcaption>
    </figure>
  );
}
