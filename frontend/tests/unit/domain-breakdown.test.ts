import { describe, it, expect } from 'vitest';
import { computeDomainBreakdown } from '../../src/pages/QuizSessionPage';

describe('Quiz domain breakdown (FR-010, US3)', () => {
  it('aggregates correct counts per domain', () => {
    const rows = computeDomainBreakdown([
      { questionId: 'a', domain: 'user-identities', isCorrect: true, elapsedSeconds: 5 },
      { questionId: 'b', domain: 'user-identities', isCorrect: false, elapsedSeconds: 5 },
      { questionId: 'c', domain: 'authentication-access', isCorrect: true, elapsedSeconds: 5 },
    ]);
    const net = rows.find((r) => r.domain === 'user-identities')!;
    expect(net.total).toBe(2);
    expect(net.correct).toBe(1);
    expect(net.pct).toBe(50);
    expect(net.weak).toBe(true);
    const sto = rows.find((r) => r.domain === 'authentication-access')!;
    expect(sto.pct).toBe(100);
    expect(sto.weak).toBe(false);
  });

  it('flags a domain below 60% as weak', () => {
    const rows = computeDomainBreakdown([
      { questionId: 'a', domain: 'workload-identities', isCorrect: false, elapsedSeconds: 5 },
      { questionId: 'b', domain: 'workload-identities', isCorrect: false, elapsedSeconds: 5 },
      { questionId: 'c', domain: 'workload-identities', isCorrect: true, elapsedSeconds: 5 },
    ]);
    expect(rows[0]!.pct).toBeLessThan(60);
    expect(rows[0]!.weak).toBe(true);
  });

  it('does not flag exactly 60%', () => {
    const rows = computeDomainBreakdown([
      { questionId: '1', domain: 'workload-identities', isCorrect: true, elapsedSeconds: 5 },
      { questionId: '2', domain: 'workload-identities', isCorrect: true, elapsedSeconds: 5 },
      { questionId: '3', domain: 'workload-identities', isCorrect: true, elapsedSeconds: 5 },
      { questionId: '4', domain: 'workload-identities', isCorrect: false, elapsedSeconds: 5 },
      { questionId: '5', domain: 'workload-identities', isCorrect: false, elapsedSeconds: 5 },
    ]);
    expect(rows[0]!.pct).toBe(60);
    expect(rows[0]!.weak).toBe(false);
  });
});
