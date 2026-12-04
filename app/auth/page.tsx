"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckCircle2,
  Cloud,
  Lock,
  LogOut,
  Mail,
  ShieldAlert,
  UserPlus,
} from "lucide-react";
import { z } from "zod";
import {
  AVATAR_LIST,
  EdulingoAvatar,
} from "@/components/brand/EdulingoAvatar";
import {
  EdulingoLogoMark,
  EdulingoWordmark,
} from "@/components/brand/EdulingoBrand";
import { GamificationHud } from "@/components/ui/GamificationHud";
import { useEdulingo } from "@/lib/store/edulingo-store";
import { getSupabaseBrowserClient } from "@/lib/supabase/client";

const authFormSchema = z.object({
  displayName: z.string().trim().max(50).optional(),
  email: z.string().trim().email("Ingresa un correo electrónico válido."),
  password: z
    .string()
    .min(6, "La contraseña debe tener al menos 6 caracteres."),
});

export default function AuthPage() {
  const router = useRouter();
  const {
    isCloudConfigured,
    authUserId,
    authEmail,
    profile,
    signOutUser,
  } = useEdulingo();

  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [displayName, setDisplayName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setSuccessMessage(null);

    const parsed = authFormSchema.safeParse({
      displayName: mode === "signup" ? displayName : undefined,
      email,
      password,
    });

    if (!parsed.success) {
      setErrorMessage(
        parsed.error.issues[0]?.message ?? "Revisa los campos ingresados."
      );
      return;
    }

    const supabase = getSupabaseBrowserClient();
    if (!supabase) {
      setErrorMessage(
        "Las variables NEXT_PUBLIC_SUPABASE_URL y NEXT_PUBLIC_SUPABASE_ANON_KEY aún no están activas en este entorno. Puedes seguir practicando con guardado local automático."
      );
      return;
    }

    setSubmitting(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email: parsed.data.email,
          password: parsed.data.password,
          options: {
            data: {
              display_name:
                parsed.data.displayName && parsed.data.displayName.length > 0
                  ? parsed.data.displayName
                  : parsed.data.email.split("@")[0],
            },
          },
        });

        if (error) {
          setErrorMessage(error.message);
          return;
        }

        if (data.session) {
          setSuccessMessage(
            "¡Cuenta creada y progreso local sincronizado con la nube!"
          );
          router.push("/profile");
        } else {
          setSuccessMessage(
            "¡Cuenta registrada! Revisa tu bandeja de correo para confirmar tu cuenta e iniciar sesión."
          );
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email: parsed.data.email,
          password: parsed.data.password,
        });

        if (error) {
          setErrorMessage(error.message);
          return;
        }

        setSuccessMessage("¡Sesión iniciada y datos sincronizados!");
        router.push("/");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <GamificationHud />

      <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-8 pb-24 md:pb-10">
        <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <div className="flex items-center gap-3">
            <EdulingoLogoMark className="h-12 w-12 shrink-0 drop-shadow-sm" />
            <div>
              <h1 className="flex items-baseline gap-1.5 text-xl font-black text-slate-900">
                <span>Cuenta</span>
                <EdulingoWordmark size="sm" />
              </h1>
              <p className="text-xs font-semibold text-slate-500">
                Sincroniza tu XP, racha y avance en cualquier dispositivo
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center justify-center gap-2 rounded-2xl border border-slate-100 bg-slate-50/80 py-2.5 px-3">
            {AVATAR_LIST.map((av) => (
              <div
                key={av.id}
                title={`${av.name} · ${av.role}`}
                className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-2 border-white bg-emerald-50 shadow-sm"
              >
                <EdulingoAvatar
                  avatarId={av.id}
                  variant="portrait"
                  className="h-10 w-10"
                />
              </div>
            ))}
          </div>

          {authUserId ? (
            <div className="mt-6 space-y-4">
              <div className="rounded-2xl border-2 border-emerald-200 bg-emerald-50 p-4 text-xs text-emerald-950">
                <div className="flex items-center gap-2 font-black text-emerald-800">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                  <span>Sesión activa en Supabase</span>
                </div>
                <p className="mt-1 font-semibold">
                  Conectado como <strong>{authEmail ?? profile.displayName}</strong>.
                  Tu progreso ({profile.totalXp} XP) está respaldado en la nube.
                </p>
              </div>

              <div className="flex flex-col gap-2.5">
                <Link href="/profile" className="btn-duo-primary w-full text-sm">
                  Ver mi perfil sincronizado
                </Link>
                <button
                  type="button"
                  onClick={() => void signOutUser()}
                  className="btn-duo-secondary w-full text-xs"
                >
                  <LogOut className="mr-1.5 h-4 w-4" />
                  <span>Cerrar sesión en este dispositivo</span>
                </button>
              </div>
            </div>
          ) : (
            <>
              {!isCloudConfigured && (
                <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-900">
                  <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                  <div>
                    <strong className="font-extrabold">
                      Modo Invitado Offline-First activo:
                    </strong>{" "}
                    Tus avances ya se guardan localmente en tu navegador. Al
                    conectar las variables de entorno de Supabase en Vercel,
                    podrás iniciar sesión aquí y fusionar todo tu XP en la nube.
                  </div>
                </div>
              )}

              {/* Selector Iniciar Sesión / Crear Cuenta */}
              <div className="mt-6 grid grid-cols-2 gap-2 rounded-2xl bg-slate-100 p-1.5">
                <button
                  type="button"
                  onClick={() => {
                    setMode("signin");
                    setErrorMessage(null);
                  }}
                  className={`rounded-xl py-2 text-xs font-extrabold transition-all ${
                    mode === "signin"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Iniciar Sesión
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode("signup");
                    setErrorMessage(null);
                  }}
                  className={`rounded-xl py-2 text-xs font-extrabold transition-all ${
                    mode === "signup"
                      ? "bg-white text-slate-900 shadow-sm"
                      : "text-slate-500 hover:text-slate-800"
                  }`}
                >
                  Crear Cuenta
                </button>
              </div>

              <form onSubmit={(e) => void handleSubmit(e)} className="mt-5 space-y-4">
                {mode === "signup" && (
                  <div>
                    <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                      Nombre o apodo
                    </label>
                    <div className="relative">
                      <UserPlus className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={displayName}
                        onChange={(e) => setDisplayName(e.target.value)}
                        placeholder="Ej. Luis Garibaldi"
                        className="w-full rounded-2xl border-2 border-slate-200 py-2.5 pl-10 pr-3.5 text-sm font-bold text-slate-900 focus:border-emerald-500 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Correo electrónico
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="tu@correo.com"
                      className="w-full rounded-2xl border-2 border-slate-200 py-2.5 pl-10 pr-3.5 text-sm font-bold text-slate-900 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-extrabold uppercase tracking-wider text-slate-500">
                    Contraseña
                  </label>
                  <div className="relative">
                    <Lock className="pointer-events-none absolute left-3.5 top-3.5 h-4 w-4 text-slate-400" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Mínimo 6 caracteres"
                      className="w-full rounded-2xl border-2 border-slate-200 py-2.5 pl-10 pr-3.5 text-sm font-bold text-slate-900 focus:border-emerald-500 focus:outline-none"
                    />
                  </div>
                </div>

                {errorMessage && (
                  <div className="rounded-2xl border border-rose-200 bg-rose-50 p-3 text-xs font-bold text-rose-800">
                    {errorMessage}
                  </div>
                )}

                {successMessage && (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-3 text-xs font-bold text-emerald-800">
                    {successMessage}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={submitting}
                  className="btn-duo-primary w-full text-sm disabled:opacity-60"
                >
                  <Cloud className="mr-1.5 h-4 w-4" />
                  <span>
                    {submitting
                      ? "Conectando..."
                      : mode === "signin"
                      ? "Entrar y sincronizar progreso"
                      : "Registrarme y respaldar XP"}
                  </span>
                </button>
              </form>

              <div className="mt-5 text-center">
                <Link
                  href="/"
                  className="text-xs font-extrabold text-slate-500 hover:text-slate-800"
                >
                  Continuar estudiando en modo invitado →
                </Link>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}
