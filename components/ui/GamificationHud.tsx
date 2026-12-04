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
    <>
      <header className="sticky top-0 z-30 w-full border-b-2 border-slate-200 bg-white/95 backdrop-blur">
        <div className="flex w-full items-center justify-between gap-2 px-3 py-2.5 sm:px-6 sm:py-3 lg:px-8">
          {/* Marca EDULINGO + Navegación Principal (Escritorio/Tablet) */}
          <div className="flex items-center gap-3 sm:gap-6 min-w-0">
            <Link href="/" className="flex items-center gap-2 sm:gap-2.5 group shrink-0">
              <EdulingoLogoMark className="h-9 w-9 sm:h-10 sm:w-10 transition-transform duration-200 group-hover:scale-105 group-hover:-rotate-3 drop-shadow-sm" />
              <div className="flex items-center">
                <EdulingoWordmark size="sm" className="sm:hidden" />
                <EdulingoWordmark size="md" className="hidden sm:inline-flex" />
                <span className="ml-2 hidden lg:inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-extrabold text-emerald-800">
                  Nv. {studentLevel.level}
                </span>
              </div>
            </Link>

            <nav
              aria-label="Navegación principal"
              className="hidden md:flex items-center gap-1.5"
            >
              {navItems.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative inline-flex items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-extrabold transition-all ${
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
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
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
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-xl border-2 px-2.5 py-1.5 text-xs font-extrabold transition-all ${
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
              className="flex items-center gap-1 rounded-xl border-2 border-slate-200 bg-orange-50 px-2 py-1 sm:px-2.5 sm:py-1.5 text-xs sm:text-sm font-extrabold text-orange-600"
            >
              <Flame className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-orange-500 text-orange-500" />
              <span>{profile.currentStreak}</span>
            </div>

            <div
              title="Experiencia acumulada"
              className="flex items-center gap-1 rounded-xl border-2 border-slate-200 bg-amber-50 px-2 py-1 sm:px-2.5 sm:py-1.5 text-xs sm:text-sm font-extrabold text-amber-700"
            >
              <Zap className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-amber-400 text-amber-500" />
              <span>{profile.totalXp}</span>
              <span className="hidden sm:inline">XP</span>
            </div>

            <Link
              href="/profile"
              title="Corazones disponibles"
              className="flex items-center gap-1 rounded-xl border-2 border-slate-200 bg-rose-50 px-2 py-1 sm:px-2.5 sm:py-1.5 text-xs sm:text-sm font-extrabold text-rose-600 hover:bg-rose-100 transition-colors"
            >
              <Heart className="h-3.5 w-3.5 sm:h-4 sm:w-4 fill-rose-500 text-rose-500" />
              <span>{practiceMode ? "∞" : profile.hearts}</span>
            </Link>

            <Link
              href="/auth"
              title={
                authUserId
                  ? "Cuenta conectada a Supabase Cloud"
                  : "Iniciar sesión o sincronizar con la nube"
              }
              className={`hidden md:inline-flex items-center gap-1.5 rounded-xl border-2 px-3 py-1.5 text-xs font-extrabold transition-all ${
                authUserId
                  ? "border-emerald-300 bg-emerald-50 text-emerald-800"
                  : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
              }`}
            >
              {authUserId ? (
                <>
                  <Cloud className="h-4 w-4 text-emerald-600" />
                  <span>
                    {syncStatus === "syncing" ? "Sincronizando..." : "Nube ✓"}
                  </span>
                </>
              ) : (
                <>
                  <LogIn className="h-4 w-4" />
                  <span>Entrar</span>
                </>
              )}
            </Link>
          </div>
        </div>
      </header>

      {/* Barra de navegación inferior fija para teléfono y tablet */}
      <nav
        aria-label="Navegación móvil"
        className="fixed bottom-0 inset-x-0 z-40 grid grid-cols-4 border-t-2 border-slate-200 bg-white/95 backdrop-blur px-2 py-1.5 pb-[max(0.375rem,env(safe-area-inset-bottom))] md:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`relative flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-extrabold transition-colors ${
                item.active
                  ? "bg-emerald-50 text-emerald-700"
                  : "text-slate-500 hover:text-slate-800"
              }`}
            >
              {item.href === "/profile" ? (
                <span className="inline-flex h-6 w-6 items-center justify-center overflow-hidden rounded-full border-2 border-emerald-300 bg-emerald-50">
                  <EdulingoAvatar
                    avatarId={preferredAvatarId}
                    variant="portrait"
                    className="h-6 w-6"
                  />
                </span>
              ) : (
                <Icon className="h-5 w-5" />
              )}
              <span>{item.label}</span>
              {item.badge !== null && (
                <span className="absolute top-1 right-4 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-500 px-1 text-[9px] font-black text-white">
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}

        <Link
          href="/auth"
          className={`flex flex-col items-center justify-center gap-0.5 rounded-xl py-1.5 text-[11px] font-extrabold transition-colors ${
            pathname === "/auth"
              ? "bg-emerald-50 text-emerald-700"
              : authUserId
              ? "text-emerald-700"
              : "text-slate-500 hover:text-slate-800"
          }`}
        >
          {authUserId ? (
            <>
              <Cloud className="h-5 w-5 text-emerald-600" />
              <span>Nube ✓</span>
            </>
          ) : (
            <>
              <LogIn className="h-5 w-5" />
              <span>Cuenta</span>
            </>
          )}
        </Link>
      </nav>
    </>
  );
}
