import { isWithinInclusiveDateRange } from '@/src/utils/inclusiveDateRange';

const window = { start: '2026-12-01', end: '2026-12-07' };

describe('isWithinInclusiveDateRange', () => {
  it('includes the start and end calendar days', () => {
    expect(
      isWithinInclusiveDateRange(new Date(2026, 11, 1, 0, 0, 0), window)
    ).toBe(true);
    expect(
      isWithinInclusiveDateRange(new Date(2026, 11, 7, 23, 59, 0), window)
    ).toBe(true);
  });

  it('excludes the moments outside the window', () => {
    expect(
      isWithinInclusiveDateRange(new Date(2026, 10, 30, 23, 59, 0), window)
    ).toBe(false);
    expect(
      isWithinInclusiveDateRange(new Date(2026, 11, 8, 0, 0, 0), window)
    ).toBe(false);
  });

  it('stays closed for a null, invalid, or reversed range', () => {
    const now = new Date(2026, 11, 3, 12, 0, 0);
    expect(isWithinInclusiveDateRange(now, null)).toBe(false);
    expect(
      isWithinInclusiveDateRange(now, { start: 'tomorrow', end: '2026-12-07' })
    ).toBe(false);
    expect(
      isWithinInclusiveDateRange(now, {
        start: '2026-12-07',
        end: '2026-12-01',
      })
    ).toBe(false);
    expect(
      isWithinInclusiveDateRange(now, {
        start: '2026-02-31',
        end: '2026-03-01',
      })
    ).toBe(false);
  });
});
