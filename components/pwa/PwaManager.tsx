"use client";

import React, { useEffect, useState } from "react";
import { Download, WifiOff, X } from "lucide-react";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

export function PwaManager() {
  const [deferredPrompt, setDeferredPrompt] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [dismissedInstall, setDismissedInstall] = useState<boolean>(false);
  const [isOffline, setIsOffline] = useState<boolean>(false);

  useEffect(() => {
    setIsOffline(!navigator.onLine);

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    if ("serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js", { updateViaCache: "none" })
        .then((registration) => registration.update())
        .catch(() => {
          // Ignorar en entornos de desarrollo sin HTTPS
        });
    }

    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    window.addEventListener("beforeinstallprompt", handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener(
        "beforeinstallprompt",
        handleBeforeInstallPrompt
      );
    };
  }, []);

  const handleInstallClick = async () => {
    if (!deferredPrompt) return;
    await deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    setDeferredPrompt(null);
  };

  return (
    <>
      {isOffline && (
        <div className="bg-amber-500 px-4 py-1.5 text-center text-xs font-extrabold text-amber-950 flex items-center justify-center gap-2">
          <WifiOff className="h-3.5 w-3.5" />
          <span>
            Sin conexión a internet — EDULINGO sigue funcionando en modo local y
            sincronizará al reconectar.
          </span>
        </div>
      )}

      {deferredPrompt && !dismissedInstall && (
        <div className="fixed bottom-20 right-4 md:bottom-4 z-50 flex max-w-sm items-center gap-3 rounded-2xl border-2 border-emerald-600 bg-white p-3.5 shadow-xl">
          <button
            type="button"
            onClick={() => void handleInstallClick()}
            className="flex items-center gap-2.5 text-left"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500 text-white border-b-2 border-emerald-700">
              <Download className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs font-black text-slate-900">
                Instalar App EDULINGO
              </span>
              <span className="block text-[11px] font-semibold text-slate-500">
                Acceso directo rápido y soporte offline
              </span>
            </span>
          </button>
          <button
            type="button"
            aria-label="Cerrar aviso de instalación"
            onClick={() => setDismissedInstall(true)}
            className="rounded-lg p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}
    </>
  );
}
