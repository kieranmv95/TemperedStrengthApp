import { TEMPERED_DAILY_FREE_ACCESS } from '@/src/data/temperedDailyFreeAccess';
import {
  isWithinInclusiveDateRange,
  type InclusiveDateRange,
} from '@/src/utils/inclusiveDateRange';

/** True while `now` falls inside the configured Tempered Daily free window. */
export function isTemperedDailyOpenToEveryone(
  now: Date,
  range: InclusiveDateRange | null = TEMPERED_DAILY_FREE_ACCESS
): boolean {
  return isWithinInclusiveDateRange(now, range);
}
