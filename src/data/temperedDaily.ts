import type { SingleWorkout, TemperedDailyWeek } from '@/src/types/workouts';

import {
  temperedDailyWeek03,
  temperedDailyWeek03Program,
} from './workouts/temperedDaily_week03';
import {
  temperedDailyWeek04,
  temperedDailyWeek04Program,
} from './workouts/temperedDaily_week04';
import {
  temperedDailyWeek05,
  temperedDailyWeek05Program,
} from './workouts/temperedDaily_week05';
import {
  temperedDailyWeek06,
  temperedDailyWeek06Program,
} from './workouts/temperedDaily_week06';
import {
  temperedDailyWeek07,
  temperedDailyWeek07Program,
} from './workouts/temperedDaily_week07';
import {
  temperedDailyWeek13,
  temperedDailyWeek13Program,
} from './workouts/temperedDaily_week13';
import {
  temperedDailyWeek14,
  temperedDailyWeek14Program,
} from './workouts/temperedDaily_week14';
import {
  temperedDailyWeek15,
  temperedDailyWeek15Program,
} from './workouts/temperedDaily_week15';
import {
  temperedDailyWeek16,
  temperedDailyWeek16Program,
} from './workouts/temperedDaily_week16';
import {
  temperedDailyWeek09,
  temperedDailyWeek09Program,
} from './workouts/temperedDaily_week09';
import {
  temperedDailyWeek10,
  temperedDailyWeek10Program,
} from './workouts/temperedDaily_week10';
import {
  temperedDailyWeek11,
  temperedDailyWeek11Program,
} from './workouts/temperedDaily_week11';
import {
  temperedDailyWeek12,
  temperedDailyWeek12Program,
} from './workouts/temperedDaily_week12';
import { withLogSchema } from './workouts';

/** Ordered oldest to newest. A new week is a new week file plus one entry here. */
export const temperedDailyProgram: TemperedDailyWeek[] = [
  temperedDailyWeek03Program,
  temperedDailyWeek04Program,
  temperedDailyWeek05Program,
  temperedDailyWeek06Program,
  temperedDailyWeek07Program,
  temperedDailyWeek13Program,
  temperedDailyWeek14Program,
  temperedDailyWeek15Program,
  temperedDailyWeek16Program,
  temperedDailyWeek09Program,
  temperedDailyWeek10Program,
  temperedDailyWeek11Program,
  temperedDailyWeek12Program,
];

/**
 * Daily sessions mix several timed blocks, so each block derives its own
 * clock at render time instead of one session timer.
 */
function withoutSessionTimer(workout: SingleWorkout): SingleWorkout {
  const withoutTimer = { ...workout };
  delete withoutTimer.timerConfig;
  return withoutTimer;
}

/** Kept out of `workout_data.ts` so these never appear in browse, search or filters. */
export const temperedDailyWorkouts: SingleWorkout[] = [
  ...temperedDailyWeek03,
  ...temperedDailyWeek04,
  ...temperedDailyWeek05,
  ...temperedDailyWeek06,
  ...temperedDailyWeek07,
  ...temperedDailyWeek13,
  ...temperedDailyWeek14,
  ...temperedDailyWeek15,
  ...temperedDailyWeek16,
  ...temperedDailyWeek09,
  ...temperedDailyWeek10,
  ...temperedDailyWeek11,
  ...temperedDailyWeek12,
]
  .map(withLogSchema)
  .map(withoutSessionTimer);

export function getTemperedDailyWorkoutById(
  id: string
): SingleWorkout | undefined {
  return temperedDailyWorkouts.find((w) => w.id === id);
}
