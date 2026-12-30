import { getSessionTotals } from '@/src/utils/sessionSummary';

describe('getSessionTotals', () => {
  it('is zero without logs', () => {
    expect(getSessionTotals({})).toEqual({ totalVolume: 0, setsCompleted: 0 });
  });

  it('adds completed and failed sets, but not unlogged ones', () => {
    expect(
      getSessionTotals({
        0: {
          0: { weight: 100, reps: 5, state: 'completed' },
          1: { weight: 100, reps: 3, state: 'failed' },
          2: { weight: 100, reps: 5, state: null },
        },
        1: { 0: { weight: 20, reps: 10, state: 'completed' } },
      })
    ).toEqual({ totalVolume: 1000, setsCompleted: 3 });
  });

  it('counts bodyweight sets without adding volume', () => {
    expect(
      getSessionTotals({
        0: { 0: { weight: null, reps: 12, state: 'completed' } },
      })
    ).toEqual({ totalVolume: 0, setsCompleted: 1 });
  });
});
