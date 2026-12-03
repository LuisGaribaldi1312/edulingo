-- ============================================================================
-- EDULINGO - Esquema Relacional PostgreSQL / Supabase (Fase 1)
-- Archivo: supabase/schema.sql
-- ============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- ----------------------------------------------------------------------------
-- Función utilitaria para actualizar automáticamente columnas `updated_at`
-- ----------------------------------------------------------------------------
CREATE OR REPLACE FUNCTION public.set_updated_at()
RETURNS TRIGGER
LANGUAGE plpgsql
AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$;

-- ----------------------------------------------------------------------------
-- 1. Niveles Académicos (`academic_levels`)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.academic_levels (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  slug TEXT NOT NULL UNIQUE CHECK (
    slug IN ('primaria', 'secundaria', 'preparatoria', 'universidad')
  ),
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  age_range TEXT NOT NULL,
  xp_multiplier NUMERIC(3,2) NOT NULL DEFAULT 1.00 CHECK (xp_multiplier >= 1.00),
  accent_color TEXT NOT NULL DEFAULT '#10b981',
  order_index SMALLINT NOT NULL CHECK (order_index > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 2. Materias (`subjects`)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.subjects (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  level_id UUID NOT NULL REFERENCES public.academic_levels(id) ON DELETE CASCADE,
  level_slug TEXT NOT NULL CHECK (
    level_slug IN ('primaria', 'secundaria', 'preparatoria', 'universidad')
  ),
  slug TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  icon_name TEXT NOT NULL DEFAULT 'BookOpen',
  color_hex TEXT NOT NULL DEFAULT '#10b981',
  order_index SMALLINT NOT NULL DEFAULT 1 CHECK (order_index > 0),
  is_published BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 3. Unidades Temáticas (`units`)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.units (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subject_id UUID NOT NULL REFERENCES public.subjects(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  description TEXT NOT NULL,
  order_index SMALLINT NOT NULL DEFAULT 1 CHECK (order_index > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 4. Micro-Lecciones (`lessons`)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.lessons (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  unit_id UUID NOT NULL REFERENCES public.units(id) ON DELETE CASCADE,
  slug TEXT NOT NULL UNIQUE,
  title TEXT NOT NULL,
  objective TEXT NOT NULL,
  xp_reward INTEGER NOT NULL DEFAULT 20 CHECK (xp_reward > 0),
  estimated_minutes SMALLINT NOT NULL DEFAULT 4 CHECK (estimated_minutes > 0),
  order_index SMALLINT NOT NULL DEFAULT 1 CHECK (order_index > 0),
  prerequisite_lesson_id UUID REFERENCES public.lessons(id) ON DELETE SET NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- ----------------------------------------------------------------------------
-- 5. Preguntas Polimórficas (`questions`)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  exercise_type TEXT NOT NULL CHECK (
    exercise_type IN ('multiple_choice', 'fill_blank', 'true_false', 'ordering')
  ),
  prompt TEXT NOT NULL,
  explanation TEXT NOT NULL,
  hint TEXT,
  points SMALLINT NOT NULL DEFAULT 10 CHECK (points > 0),
  order_index SMALLINT NOT NULL DEFAULT 1 CHECK (order_index > 0),
  payload JSONB NOT NULL,
  answer_key JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT questions_polymorphic_shape_check CHECK (
    (
      exercise_type = 'multiple_choice'
      AND (payload ? 'options')
      AND (answer_key ? 'correctOptionId')
    )
    OR (
      exercise_type = 'fill_blank'
      AND (payload ? 'sentenceTemplate')
      AND (answer_key ? 'acceptedValues')
    )
    OR (
      exercise_type = 'true_false'
      AND (payload ? 'statement')
      AND (answer_key ? 'isTrue')
    )
    OR (
      exercise_type = 'ordering'
      AND (payload ? 'items')
      AND (answer_key ? 'correctOrderIds')
    )
  )
);

-- ----------------------------------------------------------------------------
-- 6. Perfiles de Estudiante y Gamificación (`user_profiles`)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  display_name TEXT NOT NULL DEFAULT 'Estudiante EDULINGO',
  avatar_url TEXT,
  active_level_slug TEXT NOT NULL DEFAULT 'primaria' CHECK (
    active_level_slug IN ('primaria', 'secundaria', 'preparatoria', 'universidad')
  ),
  total_xp INTEGER NOT NULL DEFAULT 0 CHECK (total_xp >= 0),
  current_streak INTEGER NOT NULL DEFAULT 0 CHECK (current_streak >= 0),
  longest_streak INTEGER NOT NULL DEFAULT 0 CHECK (longest_streak >= 0),
  hearts SMALLINT NOT NULL DEFAULT 5 CHECK (hearts >= 0 AND hearts <= max_hearts),
  max_hearts SMALLINT NOT NULL DEFAULT 5 CHECK (max_hearts BETWEEN 1 AND 10),
  last_activity_date DATE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

DROP TRIGGER IF EXISTS trg_user_profiles_updated_at ON public.user_profiles;
CREATE TRIGGER trg_user_profiles_updated_at
  BEFORE UPDATE ON public.user_profiles
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- Creación automática de perfil al registrarse en Supabase Auth
CREATE OR REPLACE FUNCTION public.handle_new_auth_user()
RETURNS TRIGGER
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
  INSERT INTO public.user_profiles (id, display_name)
  VALUES (
    NEW.id,
    COALESCE(
      NEW.raw_user_meta_data->>'display_name',
      SPLIT_PART(NEW.email, '@', 1),
      'Estudiante EDULINGO'
    )
  )
  ON CONFLICT (id) DO NOTHING;
  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS on_auth_user_created_edulingo ON auth.users;
CREATE TRIGGER on_auth_user_created_edulingo
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE FUNCTION public.handle_new_auth_user();

-- ----------------------------------------------------------------------------
-- 7. Progreso por Lección (`user_lesson_progress`)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_lesson_progress (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  status TEXT NOT NULL DEFAULT 'available' CHECK (
    status IN ('locked', 'available', 'in_progress', 'completed')
  ),
  crowns SMALLINT NOT NULL DEFAULT 0 CHECK (crowns BETWEEN 0 AND 3),
  best_score_percent SMALLINT NOT NULL DEFAULT 0 CHECK (
    best_score_percent BETWEEN 0 AND 100
  ),
  attempts_count INTEGER NOT NULL DEFAULT 0 CHECK (attempts_count >= 0),
  completed_at TIMESTAMPTZ,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  UNIQUE (user_id, lesson_id)
);

DROP TRIGGER IF EXISTS trg_user_lesson_progress_updated_at ON public.user_lesson_progress;
CREATE TRIGGER trg_user_lesson_progress_updated_at
  BEFORE UPDATE ON public.user_lesson_progress
  FOR EACH ROW EXECUTE FUNCTION public.set_updated_at();

-- ----------------------------------------------------------------------------
-- 8. Bandeja de Errores para Repaso Espaciado (`user_mistakes`)
-- ----------------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS public.user_mistakes (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID NOT NULL REFERENCES public.user_profiles(id) ON DELETE CASCADE,
  question_id UUID NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  lesson_id UUID NOT NULL REFERENCES public.lessons(id) ON DELETE CASCADE,
  mistake_count INTEGER NOT NULL DEFAULT 1 CHECK (mistake_count >= 1),
  mastery_box SMALLINT NOT NULL DEFAULT 1 CHECK (mastery_box BETWEEN 1 AND 5),
  next_review_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_mistake_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  resolved BOOLEAN NOT NULL DEFAULT FALSE,
  UNIQUE (user_id, question_id)
);

-- ----------------------------------------------------------------------------
-- Índices Estratégicos de Consulta
-- ----------------------------------------------------------------------------
CREATE INDEX IF NOT EXISTS idx_subjects_level_order
  ON public.subjects(level_id, order_index);

CREATE INDEX IF NOT EXISTS idx_subjects_level_slug
  ON public.subjects(level_slug);

CREATE INDEX IF NOT EXISTS idx_units_subject_order
  ON public.units(subject_id, order_index);

CREATE INDEX IF NOT EXISTS idx_lessons_unit_order
  ON public.lessons(unit_id, order_index);

CREATE INDEX IF NOT EXISTS idx_questions_lesson_order
  ON public.questions(lesson_id, order_index);

CREATE INDEX IF NOT EXISTS idx_user_lesson_progress_lookup
  ON public.user_lesson_progress(user_id, status);

CREATE INDEX IF NOT EXISTS idx_user_mistakes_pending_review
  ON public.user_mistakes(user_id, resolved, next_review_at);

-- ----------------------------------------------------------------------------
-- Row Level Security (RLS) en las 8 Tablas
-- ----------------------------------------------------------------------------
ALTER TABLE public.academic_levels ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.subjects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.units ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lessons ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.questions ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_lesson_progress ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.user_mistakes ENABLE ROW LEVEL SECURITY;

-- Catálogo educativo: lectura pública
CREATE POLICY "Lectura publica de niveles academicos"
  ON public.academic_levels FOR SELECT
  USING (TRUE);

CREATE POLICY "Lectura publica de materias publicadas"
  ON public.subjects FOR SELECT
  USING (is_published = TRUE);

CREATE POLICY "Lectura publica de unidades"
  ON public.units FOR SELECT
  USING (TRUE);

CREATE POLICY "Lectura publica de lecciones"
  ON public.lessons FOR SELECT
  USING (TRUE);

CREATE POLICY "Lectura publica de preguntas"
  ON public.questions FOR SELECT
  USING (TRUE);

-- Datos del estudiante: acceso exclusivo al propietario autenticado
CREATE POLICY "Lectura de perfil propio"
  ON public.user_profiles FOR SELECT
  USING (auth.uid() = id);

CREATE POLICY "Insercion de perfil propio"
  ON public.user_profiles FOR INSERT
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Actualizacion de perfil propio"
  ON public.user_profiles FOR UPDATE
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Gestion propia de progreso por leccion"
  ON public.user_lesson_progress FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Gestion propia de errores para repaso"
  ON public.user_mistakes FOR ALL
  USING (auth.uid() = user_id)
  WITH CHECK (auth.uid() = user_id);
