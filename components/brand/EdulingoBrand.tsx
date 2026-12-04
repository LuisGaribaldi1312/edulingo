"use client";

import { useId } from "react";

interface EdulingoLogoMarkProps {
  className?: string;
}

/**
 * Emblema oficial de EDULINGO: escudo redondeado esmeralda con libro abierto,
 * birrete académico y chispa dorada de conocimiento.
 */
export function EdulingoLogoMark({
  className = "h-10 w-10",
}: EdulingoLogoMarkProps) {
  const uid = useId().replace(/:/g, "");
  const bgId = `edulingo-bg-${uid}`;
  const glossId = `edulingo-gloss-${uid}`;
  const goldId = `edulingo-gold-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={bgId}
          x1="8"
          y1="4"
          x2="56"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#34D399" />
          <stop offset="55%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#059669" />
        </linearGradient>
        <linearGradient
          id={glossId}
          x1="32"
          y1="4"
          x2="32"
          y2="30"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </linearGradient>
        <linearGradient
          id={goldId}
          x1="44"
          y1="14"
          x2="54"
          y2="40"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FEF08A" />
          <stop offset="100%" stopColor="#F59E0B" />
        </linearGradient>
      </defs>

      {/* Base 3D del escudo */}
      <rect x="2" y="4" width="60" height="58" rx="18" fill="#047857" />
      <rect x="2" y="2" width="60" height="56" rx="18" fill={`url(#${bgId})`} />
      <rect x="5" y="4" width="54" height="24" rx="14" fill={`url(#${glossId})`} />

      {/* Libro abierto en la base */}
      <path
        d="M15 36.5C15 34.8 16.5 33.6 18.2 34C22.4 35 27.4 36.8 32 40V50.5C27.2 47.7 22.1 46.2 17.5 45.6C16.1 45.4 15 44.2 15 42.8V36.5Z"
        fill="#FFFFFF"
      />
      <path
        d="M49 36.5C49 34.8 47.5 33.6 45.8 34C41.6 35 36.6 36.8 32 40V50.5C36.8 47.7 41.9 46.2 46.5 45.6C47.9 45.4 49 44.2 49 42.8V36.5Z"
        fill="#D1FAE5"
      />
      <path
        d="M32 40V50.5"
        stroke="#059669"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Birrete académico estilizado */}
      <path
        d="M32 13L51 22.2L32 31.4L13 22.2L32 13Z"
        fill="#FFFFFF"
      />
      <path
        d="M21 26.8V32.4C21 35 25.9 37.2 32 37.2C38.1 37.2 43 35 43 32.4V26.8L32 32.1L21 26.8Z"
        fill="#ECFDF5"
      />

      {/* Borla dorada y destello de aprendizaje */}
      <path
        d="M48 23.6V32.5"
        stroke={`url(#${goldId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <circle cx="48" cy="34.8" r="3" fill="#FACC15" />

      <path
        d="M17.5 11L18.7 14.3L22 15.5L18.7 16.7L17.5 20L16.3 16.7L13 15.5L16.3 14.3L17.5 11Z"
        fill="#FDE047"
      />
    </svg>
  );
}

interface EdulingoWordmarkProps {
  size?: "sm" | "md" | "lg";
  className?: string;
}

/**
 * Tipografía de marca EDULINGO con fuente Fredoka redondeada,
 * contraste bicolor EDU + LINGO y acento dorado.
 */
export function EdulingoWordmark({
  size = "md",
  className = "",
}: EdulingoWordmarkProps) {
  const sizeClasses =
    size === "lg"
      ? "text-2xl sm:text-[26px]"
      : size === "sm"
      ? "text-lg"
      : "text-xl sm:text-[22px]";

  return (
    <span
      className={`inline-flex items-baseline font-display font-bold leading-none tracking-[0.02em] select-none ${sizeClasses} ${className}`}
    >
      <span className="text-slate-900">EDU</span>
      <span className="bg-gradient-to-r from-emerald-600 via-emerald-500 to-teal-500 bg-clip-text text-transparent">
        LINGO
      </span>
      <span
        aria-hidden="true"
        className="ml-0.5 inline-block h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.9)]"
      />
    </span>
  );
}
