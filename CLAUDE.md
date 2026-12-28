# Project notes

A mobile-first study / quiz Progressive Web App built with React + Vite and
Supabase, for Microsoft exam **SC-300 — Microsoft Identity and Access
Administrator**. The taxonomy is set for SC-300's four skill areas
(`user-identities`, `authentication-access`, `workload-identities`,
`identity-governance`); the question bank is still empty. See `README.md` for
the stack and layout.

When adding or changing domains, keep the slugs identical across
`exams.config.json`, `frontend/src/lib/questions/types.ts` (the `Domain` union,
`DOMAIN_LABELS`, `LEARNING_PATHS`), the `questions_domain_chk` constraint in
`supabase/migrations/0001_questions.sql`, the dashboard domain lists, and the
admin JSON schemas — TypeScript's `Record<Domain, …>` will flag most drift.
