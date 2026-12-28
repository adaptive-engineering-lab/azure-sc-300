import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../lib/auth/AuthProvider';
import { ROUTES } from '../lib/routes';
import { supabase } from '../lib/supabase';

interface Row {
  display_name: string;
  total_score: number;
  quizzes_taken: number;
  is_me: boolean;
}

export default function LeaderboardPage() {
  const { user, loading } = useAuth();

  return (
    <section className="mx-auto w-full max-w-2xl">
      <header className="mb-6">
        <h1 className="text-2xl font-bold">Leaderboard</h1>
        <p className="mt-1 text-fg-muted">
          Your best score on each quiz, added together. Each quiz is worth up to 100 points.
        </p>
      </header>

      {loading ? (
        <p className="text-fg-muted">Loading…</p>
      ) : !user ? (
        <div className="rounded-lg bg-bg-elevated p-4">
          <p>Sign in to join the leaderboard.</p>
          <Link
            to={ROUTES.signIn}
            className="mt-4 inline-flex rounded-md bg-accent px-4 py-2 text-sm font-semibold text-accent-fg"
          >
            Sign in
          </Link>
        </div>
      ) : (
        <Rankings />
      )}
    </section>
  );
}

function Rankings() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [failed, setFailed] = useState(false);

  const load = useCallback(async () => {
    setFailed(false);
    const { data, error } = await supabase().rpc('get_leaderboard');
    if (error) setFailed(true);
    else setRows((data ?? []) as Row[]);
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (failed) {
    return (
      <div className="rounded-lg bg-bg-elevated p-4">
        <p>Couldn’t load the leaderboard.</p>
        <button type="button" onClick={load} className="mt-3 text-sm text-accent underline">
          Try again
        </button>
      </div>
    );
  }
  if (rows === null) return <p className="text-fg-muted">Loading…</p>;
  // No rows at all means the caller has not opted in (they would be in it).
  if (rows.length === 0) {
    return (
      <div className="rounded-lg bg-bg-elevated p-4">
        <p>You haven’t joined yet.</p>
        <p className="mt-1 text-sm text-fg-muted">
          Turn on the leaderboard in Settings to see other players and appear yourself.
        </p>
        <Link to={ROUTES.settings} className="mt-3 inline-block text-sm text-accent underline">
          Open Settings
        </Link>
      </div>
    );
  }

  return (
    <ol className="space-y-2">
      {rows.map((r, i) => (
        <li
          key={i}
          className={[
            'flex items-center gap-3 rounded-lg bg-bg-elevated p-4',
            r.is_me ? 'ring-1 ring-accent' : '',
          ].join(' ')}
        >
          {/* Equal scores share a rank. */}
          <span className="w-6 font-bold">
            {rows.findIndex((o) => o.total_score === r.total_score) + 1}
          </span>
          <span className="flex-1">
            <span className="block font-medium">
              {r.display_name}
              {r.is_me && ' (you)'}
            </span>
            <span className="block text-xs text-fg-muted">
              {r.quizzes_taken} quiz{r.quizzes_taken === 1 ? '' : 'zes'} taken
            </span>
          </span>
          <span className="font-semibold">{r.total_score}</span>
        </li>
      ))}
    </ol>
  );
}
