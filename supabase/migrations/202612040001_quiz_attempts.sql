create table public.quiz_attempts (
  id uuid primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  lesson_id text not null check (lesson_id in ('greetings', 'daily', 'food')),
  mode text not null check (mode in ('quiz', 'sprint', 'match')),
  score integer not null check (score between 0 and 5),
  total integer not null check (total = 5 and score <= total),
  completed_at timestamptz not null default now()
);

create index quiz_attempts_user_completed_idx
  on public.quiz_attempts (user_id, completed_at desc);

alter table public.quiz_attempts enable row level security;
revoke all on public.quiz_attempts from anon, authenticated;
grant select, insert on public.quiz_attempts to authenticated;

create policy "Learners read their own attempts" on public.quiz_attempts
  for select to authenticated using ((select auth.uid()) = user_id);
create policy "Learners insert their own attempts" on public.quiz_attempts
  for insert to authenticated with check ((select auth.uid()) = user_id);
