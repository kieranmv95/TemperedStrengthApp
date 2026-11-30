/** Inclusive device-local calendar days, `YYYY-MM-DD`. */
export type InclusiveDateRange = {
  start: string;
  end: string;
};

const ISO_DATE = /^(\d{4})-(\d{2})-(\d{2})$/;

/** Midnight on that calendar day in device local time, or null when invalid. */
function parseLocalDay(isoDate: string): Date | null {
  const match = ISO_DATE.exec(isoDate);
  if (!match) {
    return null;
  }
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }
  return date;
}

/**
 * True from local midnight on `start` through the end of `end`.
 * A null range, an invalid date, or a start after the end is closed.
 */
export function isWithinInclusiveDateRange(
  now: Date,
  range: InclusiveDateRange | null
): boolean {
  if (!range) {
    return false;
  }
  const start = parseLocalDay(range.start);
  const end = parseLocalDay(range.end);
  if (!start || !end || start.getTime() > end.getTime()) {
    return false;
  }
  const endExclusive = new Date(
    end.getFullYear(),
    end.getMonth(),
    end.getDate() + 1
  );
  const time = now.getTime();
  return time >= start.getTime() && time < endExclusive.getTime();
}
