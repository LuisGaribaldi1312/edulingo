import { type CookieOptions, createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseConfig } from "@/lib/supabase/config";

interface CookieToSet {
  name: string;
  value: string;
  options: CookieOptions;
}

/**
 * Crea un cliente Supabase SSR para Server Components, Route Handlers y Server Actions.
 */
export async function createSupabaseServerClient() {
  const cfg = getSupabaseConfig();
  if (!cfg) {
    return null;
  }

  const cookieStore = await cookies();

  return createServerClient(cfg.url, cfg.anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet: CookieToSet[]) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Llamado desde un Server Component puro: la mutación de cookies se delega al middleware
        }
      },
    },
  });
}
