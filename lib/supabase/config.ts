import { z } from "zod";

const supabaseEnvSchema = z.object({
  url: z.string().url(),
  anonKey: z.string().min(20),
});

export interface SupabaseRuntimeConfig {
  url: string;
  anonKey: string;
}

/**
 * Obtiene y valida con Zod las credenciales públicas de Supabase.
 * Si aún no están configuradas en el entorno, devuelve `null` de forma segura
 * para que EDULINGO opere en modo Invitado Local / Offline-First sin fallar.
 */
export function getSupabaseConfig(): SupabaseRuntimeConfig | null {
  const parsed = supabaseEnvSchema.safeParse({
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  });

  if (!parsed.success) {
    return null;
  }

  return parsed.data;
}

export function isSupabaseConfigured(): boolean {
  return getSupabaseConfig() !== null;
}
