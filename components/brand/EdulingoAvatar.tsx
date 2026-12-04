"use client";

import { useEffect, useState } from "react";
import type { AcademicLevelSlug } from "@/types/edulingo";

export type AvatarId = "leo" | "mia" | "sofi" | "mateo";
export type AvatarVariant = "full" | "bust" | "portrait";

export interface AvatarProfile {
  id: AvatarId;
  name: string;
  role: string;
  levelSlug: AcademicLevelSlug;
  motto: string;
  badgeBg: string;
  badgeBorder: string;
  badgeText: string;
  ringColor: string;
}

export const AVATAR_PROFILES: Record<AvatarId, AvatarProfile> = {
  leo: {
    id: "leo",
    name: "Leo",
    role: "Guía de Primaria",
    levelSlug: "primaria",
    motto: "¡Cada paso cuenta para dominar tus bases!",
    badgeBg: "bg-emerald-50",
    badgeBorder: "border-emerald-200",
    badgeText: "text-emerald-800",
    ringColor: "ring-emerald-400",
  },
  mia: {
    id: "mia",
    name: "Mia",
    role: "Guía de Secundaria",
    levelSlug: "secundaria",
    motto: "¡Con energía y práctica constante todo se logra!",
    badgeBg: "bg-amber-50",
    badgeBorder: "border-amber-200",
    badgeText: "text-amber-800",
    ringColor: "ring-amber-400",
  },
  sofi: {
    id: "sofi",
    name: "Sofi",
    role: "Guía de Preparatoria",
    levelSlug: "preparatoria",
    motto: "Analiza, conecta ideas y sube tu nivel académico.",
    badgeBg: "bg-teal-50",
    badgeBorder: "border-teal-200",
    badgeText: "text-teal-800",
    ringColor: "ring-teal-400",
  },
  mateo: {
    id: "mateo",
    name: "Mateo",
    role: "Guía de Universidad",
    levelSlug: "universidad",
    motto: "Domina tu carrera con precisión y visión global.",
    badgeBg: "bg-indigo-50",
    badgeBorder: "border-indigo-200",
    badgeText: "text-indigo-800",
    ringColor: "ring-indigo-400",
  },
};

export const AVATAR_LIST: AvatarProfile[] = [
  AVATAR_PROFILES.leo,
  AVATAR_PROFILES.mia,
  AVATAR_PROFILES.sofi,
  AVATAR_PROFILES.mateo,
];

const LEVEL_TO_AVATAR: Record<AcademicLevelSlug, AvatarId> = {
  primaria: "leo",
  secundaria: "mia",
  preparatoria: "sofi",
  universidad: "mateo",
};

export function getAvatarForLevel(levelSlug: AcademicLevelSlug): AvatarProfile {
  return AVATAR_PROFILES[LEVEL_TO_AVATAR[levelSlug] ?? "leo"];
}

const AVATAR_STORAGE_KEY = "edulingo_preferred_avatar";
const AVATAR_EVENT = "edulingo-avatar-change";

export function usePreferredAvatar(fallback: AvatarId = "leo"): {
  avatarId: AvatarId;
  setAvatarId: (id: AvatarId) => void;
} {
  const [avatarId, setAvatarState] = useState<AvatarId>(fallback);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(AVATAR_STORAGE_KEY) as AvatarId | null;
      if (saved && saved in AVATAR_PROFILES) {
        setAvatarState(saved);
      }
    } catch {
      // Ignorar si localStorage no está disponible
    }

    const onSync = (e: Event) => {
      const custom = e as CustomEvent<AvatarId>;
      if (custom.detail && custom.detail in AVATAR_PROFILES) {
        setAvatarState(custom.detail);
      }
    };
    window.addEventListener(AVATAR_EVENT, onSync);
    return () => window.removeEventListener(AVATAR_EVENT, onSync);
  }, []);

  const setAvatarId = (id: AvatarId) => {
    setAvatarState(id);
    try {
      window.localStorage.setItem(AVATAR_STORAGE_KEY, id);
      window.dispatchEvent(new CustomEvent<AvatarId>(AVATAR_EVENT, { detail: id }));
    } catch {
      // Ignorar errores de almacenamiento
    }
  };

  return { avatarId, setAvatarId };
}

interface EdulingoAvatarProps {
  avatarId: AvatarId;
  variant?: AvatarVariant;
  alt?: string;
  className?: string;
}

/**
 * Renderiza un avatar transparente de EDULINGO optimizado para móvil y web.
 */
export function EdulingoAvatar({
  avatarId,
  variant = "bust",
  alt,
  className = "h-20 w-20",
}: EdulingoAvatarProps) {
  const profile = AVATAR_PROFILES[avatarId];
  return (
    <img
      src={`/avatars/${avatarId}-${variant}.png`}
      alt={alt ?? `${profile.name} - ${profile.role}`}
      loading="lazy"
      decoding="async"
      className={`select-none object-contain drop-shadow-[0_6px_12px_rgba(15,23,42,0.14)] ${className}`}
    />
  );
}

interface AvatarCoachBannerProps {
  avatarId: AvatarId;
  badge?: string;
  title: string;
  message: string;
  variant?: AvatarVariant;
  className?: string;
}

/**
 * Tarjeta guía con avatar transparente y burbuja de diálogo adaptable a teléfono y escritorio.
 */
export function AvatarCoachBanner({
  avatarId,
  badge,
  title,
  message,
  variant = "bust",
  className = "",
}: AvatarCoachBannerProps) {
  const profile = AVATAR_PROFILES[avatarId];

  return (
    <div
      className={`flex items-center gap-3 sm:gap-4 rounded-3xl border-2 ${profile.badgeBorder} ${profile.badgeBg} px-4 py-3 sm:px-5 sm:py-3.5 shadow-sm ${className}`}
    >
      <div className="shrink-0">
        <EdulingoAvatar
          avatarId={avatarId}
          variant={variant}
          className="h-16 w-16 sm:h-20 sm:w-20"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className={`text-xs font-black uppercase tracking-wide ${profile.badgeText}`}>
            {profile.name}
          </span>
          <span className="text-[11px] font-bold text-slate-500">
            · {badge ?? profile.role}
          </span>
        </div>
        <p className="mt-0.5 text-sm sm:text-base font-black text-slate-900 leading-snug">
          {title}
        </p>
        <p className="mt-0.5 text-xs font-semibold text-slate-600 leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
}
