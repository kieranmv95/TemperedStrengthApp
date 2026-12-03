jest.mock('@/src/data/temperedDailyFreeAccess', () => ({
  TEMPERED_DAILY_FREE_ACCESS: {
    start: '2026-12-01',
    end: '2026-12-07',
  },
}));

import { canAccessWorkout } from '@/src/utils/workoutAccess';

describe('Tempered Daily free-access window', () => {
  const access = { isPro: false, roles: [] as string[] };
  const daily = { id: 'td_085', isPremium: true };

  it('unlocks Daily for everyone on the start and end dates', () => {
    expect(
      canAccessWorkout(daily, access, new Date(2026, 11, 1, 0, 0, 0))
    ).toBe(true);
    expect(
      canAccessWorkout(daily, access, new Date(2026, 11, 7, 23, 59, 0))
    ).toBe(true);
  });

  it('keeps Daily locked outside the window', () => {
    expect(
      canAccessWorkout(daily, access, new Date(2026, 10, 30, 23, 59, 0))
    ).toBe(false);
    expect(
      canAccessWorkout(daily, access, new Date(2026, 11, 8, 0, 0, 0))
    ).toBe(false);
  });

  it('leaves retired Daily sessions in the Pro library locked', () => {
    expect(
      canAccessWorkout(
        { id: 'td_009', isPremium: true },
        access,
        new Date(2026, 11, 3, 12, 0, 0)
      )
    ).toBe(false);
  });

  it('leaves other premium workouts locked', () => {
    expect(
      canAccessWorkout(
        { id: 'murph', isPremium: true },
        access,
        new Date(2026, 11, 3, 12, 0, 0)
      )
    ).toBe(false);
  });
});
