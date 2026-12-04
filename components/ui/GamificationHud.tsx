"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Cloud,
  Flame,
  Heart,
  LogIn,
  RotateCcw,
  ShieldCheck,
  User,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import {
  EdulingoAvatar,
  usePreferredAvatar,
} from "@/components/brand/EdulingoAvatar";
import {
  EdulingoLogoMark,
  EdulingoWordmark,
} from "@/components/brand/EdulingoBrand";
import {
  isSoundEnabled,
  setSoundEnabled,
} from "@/lib/audio/sound-effects";
import { useEdulingo } from "@/lib/store/edulingo-store";

export function GamificationHud() {
  const pathname = usePathname();
  const {
    authUserId,
    syncStatus,
    profile,
    studentLevel,
    practiceMode,
    pendingMistakesCount,
    togglePracticeMode,
  } = useEdulingo();

  const [soundOn, setSoundOn] = useState<boolean>(true);
  const { avatarId: preferredAvatarId } = usePreferredAvatar();

  useEffect(() => {
    setSoundOn(isSoundEnabled());
  }, []);

  const handleToggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
  };

  const navItems = [
    {
      href: "/",
      label: "Aprender",
      icon: BookOpen,
      active: pathname === "/",
      badge: null,
    },
    {
      href: "/review",
      label: "Repaso",
      icon: RotateCcw,
      active: pathname.startsWith("/review"),
      badge: pendingMistakesCount > 0 ? pendingMistakesCount : null,
    },
    {
      href: "/profile",
      label: "Perfil",
      icon: User,
      active: pathname.startsWith("/profile"),
      badge: null,
    },
  ];

  return (
    <header className="sticky top-0 z-30 border-b-2 border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Marca EDULINGO + Navegación Principal */}
        <div className="flex items-center gap-4 sm:gap-6">
          <Link href="/" className="flex items-center gap-2.5 group">
            <EdulingoLogoMark className="h-10 w-10 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 drop-shadow-sm" />
            <div className="flex items-center">
              <EdulingoWordmark size="md" />
              <span className="ml-2 hidden lg:inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                Nv. {studentLevel.level}
              </span>
            </div>
          </Link>

          <nav
            aria-label="Navegación principal"
            className="flex items-center gap-1.5"
          >
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-xs sm:text-sm font-extrabold transition-all ${
                    item.active
                      ? "bg-emerald-50 text-emerald-700 border-2 border-emerald-200"
                      : "text-slate-600 hover:bg-slate-100 border-2 border-transparent"
                  }`}
                >
                  {item.href === "/profile" ? (
                    <span className="inline-flex h-5 w-5 items-center justify-center overflow-hidden rounded-full border border-emerald-200 bg-emerald-50">
                      <EdulingoAvatar
                        avatarId={preferredAvatarId}
                        variant="portrait"
                        className="h-5 w-5"
                      />
                    </span>
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                  <span>{item.label}</span>
                  {item.badge !== null && (
                    <span className="ml-0.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1.5 text-[10px] font-black text-white">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Estadísticas de Racha, XP, Modo Práctica, Audio, Corazones y Auth */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <button
            type="button"
            onClick={handleToggleSound}
            title={
              soundOn
                ? "Silenciar audios y confirmación por voz"
                : "Activar audios y confirmación por voz"
            }
            aria-label={soundOn ? "Silenciar audio" : "Activar audio"}
            className={`inline-flex items-center justify-center rounded-xl border-2 p-1.5 text-xs font-extrabold transition-all ${
              soundOn
                ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100"
                : "border-slate-200 bg-slate-50 text-slate-400 hover:bg-slate-100"
            }`}
          >
            {soundOn ? (
              <Volume2 className="h-4 w-4" />
            ) : (
              <VolumeX className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => togglePracticeMode()}
            title="Alternar modo práctica sin pérdida de corazones"
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-xs font-extrabold transition-all ${
              practiceMode
                ? "border-sky-400 bg-sky-50 text-sky-700"
                : "border-slate-200 bg-slate-50 text-slate-500 hover:bg-slate-100"
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            <span className="hidden xl:inline">
              {practiceMode ? "Práctica: ON" : "Estándar"}
            </span>
          </button>

          <div
            title="Racha diaria activa"
            className="flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-orange-50 px-2.5 py-1.5 text-xs sm:text-sm font-extrabold text-orange-600"
          >
            <Flame className="h-4 w-4 fill-orange-500 text-orange-500" />
            <span>{profile.currentStreak}</span>
          </div>

          <div
            title="Experiencia acumulada"
            className="flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-amber-50 px-2.5 py-1.5 text-xs sm:text-sm font-extrabold text-amber-700"
          >
            <Zap className="h-4 w-4 fill-amber-400 text-amber-500" />
            <span>{profile.totalXp} XP</span>
          </div>

          <Link
            href="/profile"
            title="Corazones disponibles"
            className="flex items-center gap-1.5 rounded-xl border-2 border-slate-200 bg-rose-50 px-2.5 py-1.5 text-xs sm:text-sm font-extrabold text-rose-600 hover:bg-rose-100 transition-colors"
          >
            <Heart className="h-4 w-4 fill-rose-500 text-rose-500" />
            <span>{practiceMode ? "∞" : profile.hearts}</span>
          </Link>

          <Link
            href="/auth"
            title={
              authUserId
                ? "Cuenta conectada a Supabase Cloud"
                : "Iniciar sesión o sincronizar con la nube"
            }
            className={`inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
              authUserId
                ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
            }`}
          >
            {authUserId ? (
              <>
                <Cloud className="h-4 w-4 text-emerald-600" />
                <span className="hidden sm:inline">
                  {syncStatus === "syncing" ? "Sincronizando..." : "Nube ✓"}
                </span>
              </>
            ) : (
              <>
                <LogIn className="h-4 w-4" />
                <span className="hidden sm:inline">Entrar</span>
              </>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
