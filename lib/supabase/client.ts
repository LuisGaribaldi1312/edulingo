"use client";

import { createBrowserClient } from "@supabase/ssr";
import type { SupabaseClient } from "@supabase/supabase-js";
import { getSupabaseConfig } from "@/lib/supabase/config";

let browserClientInstance: SupabaseClient | null = null;

/**
 * Crea o reutiliza el cliente Supabase de navegador cuando las variables
 * `NEXT_PUBLIC_SUPABASE_URL` y `NEXT_PUBLIC_SUPABASE_ANON_KEY` están activas.
 */
export function getSupabaseBrowserClient(): SupabaseClient | null {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    return null;
  }

  if (!browserClientInstance) {
    browserClientInstance = createBrowserClient(cfg.url, cfg.anonKey);
  }

  return browserClientInstance;
}
