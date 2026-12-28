-- The leaderboard is no longer opt-in: every learner with a valid display
-- name is listed. leaderboard_opt_in is left in place, unused, so the previous
-- frontend keeps working until the new one is deployed.

alter table public.profiles drop constraint profiles_leaderboard_name_chk;

-- The name rules now apply to every name saved from here on.
alter table public.profiles
  add constraint profiles_display_name_chk check (
    display_name = '' or (
      char_length(btrim(display_name)) between 1 and 30
      and public.is_clean_name(display_name)
    )
  ) not valid;

create or replace function public.get_leaderboard()
returns table (display_name text, total_score integer, quizzes_taken integer, is_me boolean)
language sql
stable
security definer
set search_path = ''
as $$
  with best as (
    -- A null topic is the mixed all-modules quiz; it counts as one quiz.
    select s.user_id, s.topic, max(s.score_pct) as best_pct
    from public.sessions s
    where s.mode = 'mcq' and s.score_pct is not null
    group by s.user_id, s.topic
  )
  select
    btrim(p.display_name),
    coalesce(round(sum(b.best_pct::numeric)), 0)::integer,
    count(b.best_pct)::integer,
    p.id = auth.uid()
  from public.profiles p
  left join best b on b.user_id = p.id
  where char_length(btrim(p.display_name)) between 1 and 30
    and public.is_clean_name(p.display_name)
    and exists (
      select 1 from public.profiles me
      where me.id = auth.uid()
        and char_length(btrim(me.display_name)) between 1 and 30
        and public.is_clean_name(me.display_name)
    )
  group by p.id, p.display_name
  order by 2 desc, 3 desc, 1;
$$;

