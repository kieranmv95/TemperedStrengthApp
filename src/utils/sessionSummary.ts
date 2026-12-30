type LoggedSet = {
  weight: number | null;
  reps: number;
  state?: 'completed' | 'failed' | null;
};

export type SessionTotals = {
  /** Kilograms lifted: weight × reps over every logged set. */
  totalVolume: number;
  /** Attempted sets, including failed ones. */
  setsCompleted: number;
};

/** Adds up a day's logs, keyed by exercise slot and then set. */
export function getSessionTotals(
  dayLogs: Record<string, Record<string, LoggedSet>>
): SessionTotals {
  let totalVolume = 0;
  let setsCompleted = 0;
  for (const slotSets of Object.values(dayLogs)) {
    for (const set of Object.values(slotSets)) {
      if (set.state === 'completed' || set.state === 'failed') {
        setsCompleted++;
        if (set.weight !== null && set.weight > 0) {
          totalVolume += set.weight * set.reps;
        }
      }
    }
  }
  return { totalVolume, setsCompleted };
}
