import type { InclusiveDateRange } from '@/src/utils/inclusiveDateRange';

/**
 * Inclusive local calendar days when Tempered Daily is open to every user.
 * Set both dates for an event. Null keeps Daily on Pro.
 *
 * Example:
 * `{ start: '2026-12-24', end: '2026-12-26' }`
 */
export const TEMPERED_DAILY_FREE_ACCESS: InclusiveDateRange | null = {
  start: '2027-01-01',
  end: '2027-01-31',
};
