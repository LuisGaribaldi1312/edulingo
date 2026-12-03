-- ============================================================================
-- EDULINGO - Esquema Relacional y Políticas RLS (Supabase / PostgreSQL)
-- Migración: 0001_edulingo_schema.sql
-- ============================================================================

create extension if not exists "pgcrypto";

-- 1. Tipos Enumerados de Dominio
do $$ begin
  create type public.academic_level_id as enum (
    'primaria',
    'secundaria',
    'preparatoria',
    'universidad'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.subject_category as enum (
    'matematicas',
    'ciencias',
    'humanidades',
    'lenguaje',
    'tecnologia',
    'negocios'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.question_type as enum (
    'multiple_choice',
    'fill_blank',
    'true_false',
    'ordering'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.difficulty_tier as enum (
    'basico',
    'intermedio',
    'avanzado',
    'examen'
  );
exception when duplicate_object then null; end $$;

do $$ begin
  create type public.lesson_status as enum (
    'bloqueada',
    'disponible',
    'en_progreso',
    'completada'
  );
exception when duplicate_object then null; end $$;

-- 2. Tablas Curriculares (Desacopladas de la UI)

create table if not exists public.levels (
  id public.academic_level_id primary key,
  slug text not null unique,
  name text not null,
  short_label text not null,
  age_or_stage_range text not null,
  pedagogical_focus text not null,
  xp_multiplier numeric(3,2) not null default 1.00 check (xp_multiplier >= 1.00),
  default_max_hearts smallint not null default 5 check (default_max_hearts between 1 and 10),
  recommended_timer_seconds integer check (recommended_timer_seconds is null or recommended_timer_seconds > 0),
  theme jsonb not null default '{}'::jsonb,
  order_index smallint not null,
  created_at timestamptz not null default now()
);

create table if not exists public.subjects (
  id text primary key,
  level_id public.academic_level_id not null references public.levels(id) on delete cascade,
  slug text not null unique,
  name text not null,
  description text not null,
  category public.subject_category not null,
  icon_name text not null default 'BookOpen',
  accent_color text not null default '#10b981',
  estimated_hours numeric(4,1) not null default 2.0,
  order_index smallint not null default 1,
  is_published boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.units (
  id text primary key,
  subject_id text not null references public.subjects(id) on delete cascade,
  title text not null,
  subtitle text not null,
  learning_objective text not null,
  order_index smallint not null default 1,
  created_at timestamptz not null default now()
);

create table if not exists public.lessons (
  id text primary key,
  unit_id text not null references public.units(id) on delete cascade,
  slug text not null unique,
  title text not null,
  summary text not null,
  order_index smallint not null default 1,
  prerequisite_lesson_ids text[] not null default '{}',
  base_xp_reward integer not null default 20 check (base_xp_reward > 0),
  estimated_minutes smallint not null default 4 check (estimated_minutes > 0),
  is_timed_challenge boolean not null default false,
  time_limit_seconds integer check (time_limit_seconds is null or time_limit_seconds > 0),
  created_at timestamptz not null default now()
);

create table if not exists public.questions (
  id text primary key,
  lesson_id text not null references public.lessons(id) on delete cascade,
  order_index smallint not null default 1,
  type public.question_type not null,
  difficulty public.difficulty_tier not null default 'basico',
  prompt text not null,
  context_snippet text,
  hint text,
  explanation text not null,
  points smallint not null default 10 check (points > 0),
  payload jsonb not null,
  created_at timestamptz not null default now(),
  -- Garantiza integridad mínima del payload polimórfico según el tipo
  constraint questions_payload_check check (
    (type = 'multiple_choice' and payload ? 'options' and payload ? 'correctOptionId') or
    (type = 'fill_blank' and payload ? 'templateWithBlank' and payload ? 'acceptedAnswers') or
    (type = 'true_false' and payload ? 'statement' and payload ? 'correctValue') or
    (type = 'ordering' and payload ? 'items' and payload ? 'correctOrderIds')
  )
);

-- 3. Tablas de Estudiante, Gamificación y Repaso Espaciado

create table if not exists public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default 'Estudiante EDULINGO',
  avatar_id text not null default 'owl-scholar',
  preferred_level_id public.academic_level_id not null default 'primaria' references public.levels(id),
  active_subject_id text references public.subjects(id) on delete set null,
  total_xp integer not null default 0 check (total_xp >= 0),
  player_level integer not null default 1 check (player_level >= 1),
  current_streak_days integer not null default 0 check (current_streak_days >= 0),
  longest_streak_days integer not null default 0 check (longest_streak_days >= 0),
  last_activity_date date,
  streak_freeze_count smallint not null default 1 check (streak_freeze_count >= 0),
  hearts smallint not null default 5 check (hearts >= 0),
  max_hearts smallint not null default 5 check (max_hearts between 1 and 10),
  practice_mode_default boolean not null default false,
  hearts_updated_at timestamptz not null default now(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.user_lesson_progress (
  user_id uuid not null references public.profiles(user_id) on delete cascade,
  lesson_id text not null references public.lessons(id) on delete cascade,
  status public.lesson_status not null default 'disponible',
  crowns smallint not null default 0 check (crowns between 0 and 3),
  completed_count integer not null default 0 check (completed_count >= 0),
  best_accuracy_percent smallint not null default 0 check (best_accuracy_percent between 0 and 100),
  xp_earned_total integer not null default 0 check (xp_earned_total >= 0),
  last_practiced_at timestamptz,
  updated_at timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

create table if not exists public.mistake_reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles(user_id) on delete cascade,
  question_id text not null references public.questions(id) on delete cascade,
  lesson_id text not null references public.lessons(id) on delete cascade,
  subject_id text not null references public.subjects(id) on delete cascade,
  level_id public.academic_level_id not null references public.levels(id) on delete cascade,
  question_type public.question_type not null,
  leitner_box smallint not null default 1 check (leitner_box between 1 and 5),
  mistake_count integer not null default 1 check (mistake_count >= 1),
  consecutive_correct_count smallint not null default 0 check (consecutive_correct_count >= 0),
  last_failed_at timestamptz not null default now(),
  next_review_at timestamptz not null default now(),
  resolved boolean not null default false,
  unique (user_id, question_id)
);

create table if not exists public.daily_xp_logs (
  user_id uuid not null references public.profiles(user_id) on delete cascade,
  activity_date date not null,
  xp_earned integer not null default 0 check (xp_earned >= 0),
  lessons_completed smallint not null default 0 check (lessons_completed >= 0),
  primary key (user_id, activity_date)
);

-- 4. Índices de Rendimiento
create index if not exists idx_subjects_level on public.subjects(level_id, order_index);
create index if not exists idx_units_subject on public.units(subject_id, order_index);
create index if not exists idx_lessons_unit on public.lessons(unit_id, order_index);
create index if not exists idx_questions_lesson on public.questions(lesson_id, order_index);
create index if not exists idx_mistake_reviews_due on public.mistake_reviews(user_id, resolved, next_review_at);

-- 5. Trigger automático de perfil al registrarse en Supabase Auth
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (user_id, display_name)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'display_name', split_part(new.email, '@', 1), 'Estudiante')
  )
  on conflict (user_id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- 6. Row Level Security (RLS)
alter table public.levels enable row level security;
alter table public.subjects enable row level security;
alter table public.units enable row level security;
alter table public.lessons enable row level security;
alter table public.questions enable row level security;
alter table public.profiles enable row level security;
alter table public.user_lesson_progress enable row level security;
alter table public.mistake_reviews enable row level security;
alter table public.daily_xp_logs enable row level security;

-- Lectura pública del catálogo académico publicado
create policy "Catálogo de niveles público" on public.levels for select using (true);
create policy "Materias publicadas visibles" on public.subjects for select using (is_published = true);
create policy "Unidades públicas" on public.units for select using (true);
create policy "Lecciones públicas" on public.lessons for select using (true);
create policy "Preguntas públicas" on public.questions for select using (true);

-- Aislamiento estricto por estudiante autenticado
create policy "Perfil propio lectura" on public.profiles
  for select using (auth.uid() = user_id);
create policy "Perfil propio escritura" on public.profiles
  for update using (auth.uid() = user_id);
create policy "Perfil propio inserción" on public.profiles
  for insert with check (auth.uid() = user_id);

create policy "Progreso propio gestión total" on public.user_lesson_progress
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Errores propios gestión total" on public.mistake_reviews
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Historial diario propio gestión total" on public.daily_xp_logs
  for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
