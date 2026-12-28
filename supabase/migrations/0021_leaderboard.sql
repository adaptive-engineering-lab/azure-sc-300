-- Opt-in leaderboard: a learner's best score on each MCQ quiz, added together.
--
-- RLS (0007) keeps profiles and sessions private to their owner, so the
-- leaderboard goes through one SECURITY DEFINER function that exposes only a
-- display name and totals. It is reciprocal: only opted-in learners appear,
-- and only opted-in learners get any rows back.

alter table public.profiles
  add column leaderboard_opt_in boolean not null default false;

-- A basic word filter for names shown to others. It reads common look-alike
-- characters as letters. Strong words are matched anywhere, even spaced out;
-- words that also occur inside real names are matched only as whole words.
-- Determined people can still get round it.
create function public.is_clean_name(name text)
returns boolean
language sql
immutable
set search_path = ''
as $$
  with n as (select translate(lower(name), '013457@$!', 'oieastasi') as t)
  select
    regexp_replace(n.t, '[^a-z]', '', 'g')
      !~ '(fuck|nigger|nigga|faggot|bitch|wanker|bollock|asshole|arsehole|whore|porn)'
    and n.t !~ '(^|[^a-z])(ass|arse|cock|cunts?|dick|fag|knob|piss|prick|shit|shitty|shithead|bullshit|slut|tits?|twat|wank|cum|rapist|retard|bastard)($|[^a-z])'
  from n
$$;

-- Joining requires a clean display name of 1 to 30 characters.
alter table public.profiles
  add constraint profiles_leaderboard_name_chk check (
    not leaderboard_opt_in or (
      char_length(btrim(display_name)) between 1 and 30
      and public.is_clean_name(display_name)
    )
  );

create function public.get_leaderboard()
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
  where p.leaderboard_opt_in
    and exists (
      select 1 from public.profiles me
      where me.id = auth.uid() and me.leaderboard_opt_in
    )
  group by p.id, p.display_name
  order by 2 desc, 3 desc, 1;
$$;

revoke execute on function public.get_leaderboard() from public, anon;
grant execute on function public.get_leaderboard() to authenticated;
