import { getTemperedDailyWorkoutById } from '@/src/data/temperedDaily';
import type { SingleWorkout } from '@/src/types/workouts';
import { isTemperedDailyOpenToEveryone } from '@/src/utils/temperedDailyAccess';

export const COACH_ROLE = 'coach';

export type WorkoutAccessInput = {
  isPro: boolean;
  roles: string[];
};

type WorkoutAccessTarget = Pick<SingleWorkout, 'isPremium' | 'allowedRoles'> & {
  id?: string;
};

/**
 * Premium workouts unlock for Pro subscribers, for any role listed on
 * `workout.allowedRoles` (e.g. coach on skill sessions), and for every user
 * while a Tempered Daily free-access window is open. The window only covers
 * sessions still scheduled on a Daily week, not retired ones that now live in
 * the Pro workout library.
 */
export function canAccessWorkout(
  workout: WorkoutAccessTarget,
  access: WorkoutAccessInput,
  now: Date = new Date()
): boolean {
  if (!workout.isPremium) {
    return true;
  }
  if (access.isPro) {
    return true;
  }
  if (
    workout.id !== undefined &&
    getTemperedDailyWorkoutById(workout.id) !== undefined &&
    isTemperedDailyOpenToEveryone(now)
  ) {
    return true;
  }
  const allowedRoles = workout.allowedRoles;
  if (!allowedRoles || allowedRoles.length === 0) {
    return false;
  }
  return allowedRoles.some((role) => access.roles.includes(role));
}

export function isWorkoutLocked(
  workout: WorkoutAccessTarget,
  access: WorkoutAccessInput,
  now: Date = new Date()
): boolean {
  return !canAccessWorkout(workout, access, now);
}

/** Badge copy for premium content that may also unlock for listed roles. */
export function premiumAccessBadgeLabel(
  allowedRoles?: readonly string[]
): string {
  if (allowedRoles?.includes(COACH_ROLE)) {
    return 'PRO / COACH';
  }
  return 'PRO';
}
