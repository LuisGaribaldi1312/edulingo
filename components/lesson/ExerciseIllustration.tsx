"use client";

import React, { useMemo } from "react";
import type { ExerciseType, Subject } from "@/types/edulingo";

interface ExerciseIllustrationProps {
  prompt: string;
  exerciseType: ExerciseType;
  subject?: Pick<Subject, "name" | "iconName" | "colorHex" | "levelSlug">;
}

type VisualTheme =
  | "fractions"
  | "geometry"
  | "math_chart"
  | "nature_cycle"
  | "science_atom"
  | "computing"
  | "business"
  | "geography"
  | "language"
  | "ordering_flow"
  | "concept_card";

function detectVisualTheme(
  prompt: string,
  exerciseType: ExerciseType,
  subject?: Pick<Subject, "name" | "iconName" | "colorHex">
): { theme: VisualTheme; label: string } {
  const text = `${subject?.name ?? ""} ${prompt}`.toLowerCase();

  if (
    /fracci|numerador|denominador|rebanada|mitad|medio|cuarto|tercio|1\/2|1\/4|3\/5|entero/.test(
      text
    )
  ) {
    return { theme: "fractions", label: "Representación visual de fracciones" };
  }
  if (
    /triángul|ángulo|área|perímetro|círculo|pitágor|rectángulo|geometr|polígono|radio/.test(
      text
    )
  ) {
    return { theme: "geometry", label: "Esquema geométrico de referencia" };
  }
  if (
    /algoritmo|program|comput|código|base de datos|sql|red|binario|pila|cola|grafo|árbol|software|ciber|arquitectura|sistema operativo|api|servidor/.test(
      text
    ) ||
    subject?.iconName === "Code2" ||
    subject?.iconName === "Database"
  ) {
    return { theme: "computing", label: "Diagrama lógico y computacional" };
  }
  if (
    /administra|finanza|econom|contab|mercado|marketing|empresa|presupuesto|balance|costo|oferta|demanda|inversión|capital|negocio|auditor/.test(
      text
    ) ||
    subject?.iconName === "TrendingUp" ||
    subject?.iconName === "BarChart3"
  ) {
    return { theme: "business", label: "Modelo financiero y organizacional" };
  }
  if (
    /agua|evapor|condens|lluvia|fotosíntesis|planta|célula|biolog|adn|gen|ecosistema|respiración|naturaleza/.test(
      text
    ) ||
    subject?.iconName === "Leaf" ||
    subject?.iconName === "Dna"
  ) {
    return { theme: "nature_cycle", label: "Esquema biológico y natural" };
  }
  if (
    /física|fuerza|energía|eléctr|circuito|velocidad|gravedad|átomo|químic|molécula|enlace|ph|reacción|masa|aceleración/.test(
      text
    ) ||
    subject?.iconName === "Atom" ||
    subject?.iconName === "FlaskConical"
  ) {
    return { theme: "science_atom", label: "Modelo físico-químico de apoyo" };
  }
  if (
    /ecuaci|álgebra|función|derivada|integral|cálculo|probabilidad|estadíst|porcentaje|regla de tres|suma|resta|multiplic|divisi|matemát/.test(
      text
    ) ||
    subject?.iconName === "Calculator" ||
    subject?.iconName === "Sigma" ||
    subject?.iconName === "PieChart"
  ) {
    return { theme: "math_chart", label: "Gráfica y relación matemática" };
  }
  if (
    /historia|geograf|mapa|mundo|continente|país|civilización|revolución|constitución|cívica|sociedad/.test(
      text
    ) ||
    subject?.iconName === "Globe" ||
    subject?.iconName === "Compass"
  ) {
    return { theme: "geography", label: "Contexto histórico y geográfico" };
  }
  if (
    /gramática|ortografía|verbo|sustantivo|lectura|oración|acento|sinónimo|inglés|english|vocabulario|literatura|redacción|español/.test(
      text
    ) ||
    subject?.iconName === "BookText" ||
    subject?.iconName === "Languages" ||
    subject?.iconName === "PenTool"
  ) {
    return { theme: "language", label: "Estructura lingüística y lectura" };
  }

  if (exerciseType === "ordering") {
    return { theme: "ordering_flow", label: "Secuencia lógica paso a paso" };
  }
  return { theme: "concept_card", label: "Esquema visual del concepto" };
}

/**
 * Ilustración SVG educativa y compacta adaptada al tamaño del ejercicio
 * en teléfono, tablet y escritorio, sin exceder el contenedor.
 */
export function ExerciseIllustration({
  prompt,
  exerciseType,
  subject,
}: ExerciseIllustrationProps) {
  const accent = subject?.colorHex ?? "#10b981";
  const { theme, label } = useMemo(
    () => detectVisualTheme(prompt, exerciseType, subject),
    [prompt, exerciseType, subject]
  );

  return (
    <figure className="mt-4 w-full overflow-hidden rounded-2xl border-2 border-slate-100 bg-gradient-to-br from-slate-50 via-white to-emerald-50/40 p-3 sm:p-3.5">
      <div className="mx-auto flex h-28 sm:h-32 w-full max-w-md items-center justify-center">
        <svg
          viewBox="0 0 360 120"
          className="h-full w-full"
          role="img"
          aria-label={label}
        >
          {theme === "fractions" && (
            <g>
              {/* Círculo dividido en cuartos (3/4 sombreado) */}
              <circle cx="88" cy="60" r="42" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
              <path d="M88 60 L88 18 A42 42 0 1 1 46 60 Z" fill={accent} fillOpacity="0.85" />
              <line x1="88" y1="18" x2="88" y2="102" stroke="#065F46" strokeWidth="2.5" />
              <line x1="46" y1="60" x2="130" y2="60" stroke="#065F46" strokeWidth="2.5" />

              {/* Barra de fracción */}
              <rect x="168" y="34" width="152" height="28" rx="8" fill="#F1F5F9" stroke="#CBD5E1" strokeWidth="2" />
              <rect x="168" y="34" width="114" height="28" rx="8" fill={accent} fillOpacity="0.85" />
              <line x1="206" y1="34" x2="206" y2="62" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="244" y1="34" x2="244" y2="62" stroke="#FFFFFF" strokeWidth="2" />
              <line x1="282" y1="34" x2="282" y2="62" stroke="#0F172A" strokeOpacity="0.2" strokeWidth="2" />
              <text x="244" y="84" textAnchor="middle" fill="#0F172A" fontSize="12" fontWeight="800">
                Numerador / Denominador
              </text>
              <text x="244" y="100" textAnchor="middle" fill="#64748B" fontSize="10" fontWeight="700">
                Partes iguales del entero
              </text>
            </g>
          )}

          {theme === "geometry" && (
            <g>
              {/* Triángulo rectángulo */}
              <polygon points="56,94 56,26 146,94" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="3" strokeLinejoin="round" />
              <rect x="56" y="82" width="12" height="12" fill="none" stroke="#0F172A" strokeWidth="2" />
              <text x="42" y="64" fill="#0F172A" fontSize="12" fontWeight="800">a</text>
              <text x="98" y="108" fill="#0F172A" fontSize="12" fontWeight="800">b</text>
              <text x="108" y="54" fill={accent} fontSize="12" fontWeight="800">c</text>

              {/* Círculo con radio */}
              <circle cx="258" cy="60" r="36" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              <circle cx="258" cy="60" r="3" fill="#0F172A" />
              <line x1="258" y1="60" x2="294" y2="60" stroke="#0F172A" strokeWidth="2.5" strokeDasharray="4 2" />
              <text x="276" y="53" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">r</text>
            </g>
          )}

          {theme === "math_chart" && (
            <g>
              {/* Plano cartesiano */}
              <line x1="58" y1="98" x2="178" y2="98" stroke="#64748B" strokeWidth="2" />
              <line x1="72" y1="20" x2="72" y2="108" stroke="#64748B" strokeWidth="2" />
              <path d="M74 92 Q116 86 164 26" fill="none" stroke={accent} strokeWidth="3.5" strokeLinecap="round" />
              <circle cx="118" cy="70" r="4.5" fill="#F59E0B" />
              <circle cx="152" cy="40" r="4.5" fill="#F59E0B" />

              {/* Tarjeta fórmula */}
              <rect x="204" y="28" width="124" height="64" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
              <text x="266" y="56" textAnchor="middle" fill="#0F172A" fontSize="15" fontWeight="800">
                f(x) = y
              </text>
              <text x="266" y="76" textAnchor="middle" fill="#64748B" fontSize="11" fontWeight="700">
                Relación y cálculo
              </text>
            </g>
          )}

          {theme === "nature_cycle" && (
            <g>
              {/* Sol y nube */}
              <circle cx="72" cy="36" r="16" fill="#FDE047" stroke="#F59E0B" strokeWidth="2.5" />
              <path d="M138 46 H190 A14 14 0 0 0 190 22 A18 18 0 0 0 156 18 A14 14 0 0 0 138 46 Z" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2.5" />
              {/* Gotas */}
              <line x1="152" y1="54" x2="148" y2="68" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="170" y1="54" x2="166" y2="68" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
              <line x1="188" y1="54" x2="184" y2="68" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
              {/* Hoja / Planta */}
              <path d="M250 96 C250 62 284 40 310 40 C310 72 282 96 250 96 Z" fill="#34D399" stroke="#059669" strokeWidth="2.5" />
              <line x1="250" y1="96" x2="294" y2="54" stroke="#065F46" strokeWidth="2" strokeLinecap="round" />
              {/* Agua base */}
              <rect x="44" y="88" width="164" height="16" rx="8" fill="#BAE6FD" />
            </g>
          )}

          {theme === "science_atom" && (
            <g>
              {/* Átomo */}
              <ellipse cx="110" cy="60" rx="46" ry="18" transform="rotate(28 110 60)" fill="none" stroke={accent} strokeWidth="2.5" />
              <ellipse cx="110" cy="60" rx="46" ry="18" transform="rotate(-28 110 60)" fill="none" stroke="#6366F1" strokeWidth="2.5" />
              <circle cx="110" cy="60" r="9" fill="#F59E0B" />
              <circle cx="150" cy="48" r="4" fill="#0EA5E9" />
              <circle cx="72" cy="74" r="4" fill="#0EA5E9" />

              {/* Matraz / Vector */}
              <path d="M242 26 H266 L266 48 L292 92 A6 6 0 0 1 287 100 H221 A6 6 0 0 1 216 92 L242 48 Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
              <path d="M228 76 H280 L289 92 H219 Z" fill="#34D399" fillOpacity="0.65" />
              <circle cx="254" cy="66" r="3" fill="#059669" />
            </g>
          )}

          {theme === "computing" && (
            <g>
              {/* Nodos de flujo / arquitectura */}
              <rect x="34" y="40" width="76" height="38" rx="10" fill="#EEF2FF" stroke="#6366F1" strokeWidth="2.5" />
              <text x="72" y="63" textAnchor="middle" fill="#312E81" fontSize="11" fontWeight="800">Entrada</text>

              <line x1="110" y1="59" x2="140" y2="59" stroke="#64748B" strokeWidth="2.5" />
              <polygon points="140,54 148,59 140,64" fill="#64748B" />

              <rect x="148" y="34" width="84" height="50" rx="12" fill={accent} fillOpacity="0.16" stroke={accent} strokeWidth="2.5" />
              <text x="190" y="56" textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="800">Proceso</text>
              <text x="190" y="72" textAnchor="middle" fill="#475569" fontSize="9.5" fontWeight="700">{"{ lógica }"}</text>

              <line x1="232" y1="59" x2="262" y2="59" stroke="#64748B" strokeWidth="2.5" />
              <polygon points="262,54 270,59 262,64" fill="#64748B" />

              <rect x="270" y="40" width="64" height="38" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="302" y="63" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">Salida</text>
            </g>
          )}

          {theme === "business" && (
            <g>
              {/* Gráfica de barras + flecha de crecimiento */}
              <rect x="52" y="70" width="24" height="30" rx="5" fill="#CBD5E1" />
              <rect x="86" y="54" width="24" height="46" rx="5" fill="#93C5FD" />
              <rect x="120" y="38" width="24" height="62" rx="5" fill={accent} />
              <rect x="154" y="24" width="24" height="76" rx="5" fill="#F59E0B" />
              <path d="M58 60 L96 42 L132 30 L168 16" fill="none" stroke="#0F172A" strokeWidth="2.5" strokeLinecap="round" />

              {/* Tarjeta KPI */}
              <rect x="206" y="28" width="118" height="64" rx="14" fill="#FFFBEB" stroke="#FCD34D" strokeWidth="2" />
              <text x="265" y="54" textAnchor="middle" fill="#92400E" fontSize="13" fontWeight="800">Estrategia</text>
              <text x="265" y="74" textAnchor="middle" fill="#B45309" fontSize="10.5" fontWeight="700">Valor &amp; Gestión</text>
            </g>
          )}

          {theme === "geography" && (
            <g>
              {/* Globo terráqueo + brújula */}
              <circle cx="104" cy="60" r="38" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
              <ellipse cx="104" cy="60" rx="18" ry="38" fill="none" stroke="#0284C7" strokeWidth="2" />
              <line x1="66" y1="60" x2="142" y2="60" stroke="#0284C7" strokeWidth="2" />
              <path d="M88 38 Q106 44 100 58 Q90 66 82 54 Z" fill="#34D399" />
              <path d="M114 54 Q130 58 126 76 Q114 82 110 66 Z" fill="#34D399" />

              {/* Línea de tiempo */}
              <line x1="184" y1="60" x2="318" y2="60" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
              <circle cx="198" cy="60" r="8" fill={accent} />
              <circle cx="252" cy="60" r="8" fill="#F59E0B" />
              <circle cx="306" cy="60" r="8" fill="#0284C7" />
              <text x="252" y="88" textAnchor="middle" fill="#475569" fontSize="11" fontWeight="700">
                Tiempo y Espacio
              </text>
            </g>
          )}

          {theme === "language" && (
            <g>
              {/* Libro abierto */}
              <path d="M52 34 Q96 26 122 38 V94 Q96 84 52 92 Z" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
              <path d="M192 34 Q148 26 122 38 V94 Q148 84 192 92 Z" fill="#ECFDF5" stroke="#059669" strokeWidth="2.5" />
              <line x1="66" y1="52" x2="108" y2="52" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />
              <line x1="66" y1="66" x2="104" y2="66" stroke="#CBD5E1" strokeWidth="3" strokeLinecap="round" />
              <line x1="136" y1="52" x2="176" y2="52" stroke={accent} strokeWidth="3" strokeLinecap="round" />
              <line x1="136" y1="66" x2="170" y2="66" stroke="#94A3B8" strokeWidth="3" strokeLinecap="round" />

              {/* Burbuja de texto */}
              <rect x="220" y="34" width="104" height="46" rx="14" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2.5" />
              <text x="272" y="61" textAnchor="middle" fill="#92400E" fontSize="14" fontWeight="800">Aa · Bb · Cc</text>
            </g>
          )}

          {theme === "ordering_flow" && (
            <g>
              {[1, 2, 3, 4].map((step, idx) => {
                const cx = 66 + idx * 76;
                return (
                  <g key={step}>
                    {idx < 3 && (
                      <line x1={cx + 22} y1="60" x2={cx + 54} y2="60" stroke="#94A3B8" strokeWidth="3" strokeDasharray="4 3" />
                    )}
                    <circle cx={cx} cy="60" r="22" fill={idx === 0 ? accent : "#F1F5F9"} stroke={idx === 0 ? accent : "#CBD5E1"} strokeWidth="2.5" />
                    <text x={cx} y="65" textAnchor="middle" fill={idx === 0 ? "#FFFFFF" : "#0F172A"} fontSize="14" fontWeight="800">
                      {step}
                    </text>
                  </g>
                );
              })}
            </g>
          )}

          {theme === "concept_card" && (
            <g>
              <circle cx="110" cy="60" r="28" fill={accent} fillOpacity="0.18" stroke={accent} strokeWidth="3" />
              <text x="110" y="65" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">Idea</text>
              <line x1="138" y1="60" x2="196" y2="38" stroke="#94A3B8" strokeWidth="2.5" />
              <line x1="138" y1="60" x2="196" y2="82" stroke="#94A3B8" strokeWidth="2.5" />
              <rect x="196" y="22" width="112" height="30" rx="10" fill="#ECFDF5" stroke="#10B981" strokeWidth="2" />
              <text x="252" y="41" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="800">Concepto clave</text>
              <rect x="196" y="68" width="112" height="30" rx="10" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
              <text x="252" y="87" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="800">Ejemplo práctico</text>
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
