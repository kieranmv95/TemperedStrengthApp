import {
  fiveMinuteCooldown,
  fiveMinuteWarmup,
} from '@/src/data/programModules';
import { motion } from '@/src/constants/tokens';
import { useTimerNotification } from '@/src/hooks/useTimerNotification';
import { useWeightUnit } from '@/src/hooks/useWeightUnit';
import type {
  ExerciseSlot,
  WorkoutSlot,
} from '@/src/screens/workoutScreenConstants';
import { increment } from '@/src/services/metricService';
import {
  endRestTimerSurface,
  startRestTimerSurface,
  syncRestTimerSurface,
  updateRestTimerSurface,
} from '@/src/services/restTimerSurface';
import type { Workout, WorkoutV1 } from '@/src/types/program';
import type {
  ActiveSession,
  CompletedSession,
  CompletedSessions,
  ProgramSessionStatus,
  ProgramSessionStatuses,
  RestTimerState,
} from '@/src/types/storage';
import { haptics } from '@/src/utils/haptics';
import { getProgramById } from '@/src/utils/program';
import { buildRestTimerSurfacePayload } from '@/src/utils/restTimerSurfacePayload';
import type { ProgramDaySplitKey } from '@/src/utils/programStartWeekday';
import {
  getShiftedWorkoutForDaySinceStart,
  listShiftedTrainingDayDeltasForProgram,
  type ProgramSessionShiftsStore,
} from '@/src/utils/programWeekPattern';
import {
  clearActiveSession,
  clearCompletedSession,
  clearProgramSessionStatus,
  clearRestTimer,
  getActiveProgramId,
  getActiveSession,
  getCompletedSession,
  getCompletedSessionsStore,
  getConditioningLogsForDay,
  getExerciseSwapsForDay,
  getProgramCooldownModuleEnabled,
  appendProgramSessionShift,
  getProgramSessionShiftsStore,
  getProgramSessionStatus,
  getProgramSessionStatuses,
  getProgramStartDate,
  getProgramWarmupModuleEnabled,
  getProgramWorkoutWeekdays,
  getRestTimer,
  getWorkoutLogsForDay,
  getWorkoutNotes,
  moveProgramDayData,
  saveCompletedSession,
  saveRestTimer,
  saveWorkoutNotes,
  setProgramCooldownModuleEnabled,
  setProgramSessionStatus,
  setProgramWarmupModuleEnabled,
} from '@/src/utils/storage';
import { getSessionTotals } from '@/src/utils/sessionSummary';
import { buildWorkoutExportText } from '@/src/utils/workoutExport';
import { usePostHog } from 'posthog-react-native';
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentRef,
} from 'react';
import { Alert, Keyboard, ScrollView, Share, TextInput } from 'react-native';
import {
  analyticsWeekDayFromDayIndex,
  posthogEventsNames,
} from '../services/posthogEvents';

type SessionSummary = {
  /** Null when the session has no recorded start time. */
  duration: number | null;
  totalVolume: number;
  setsCompleted: number;
  showStrengthStats: boolean;
};

async function readSessionSummary(
  dayIndex: number,
  workout: Workout | null
): Promise<Omit<SessionSummary, 'duration'> & { exerciseCount: number }> {
  if (workout?.format === 'v2') {
    const completion = await getConditioningLogsForDay(dayIndex);
    const setsCompleted = Object.values(completion).filter(
      (b) => b.completed
    ).length;
    return {
      totalVolume: 0,
      setsCompleted,
      showStrengthStats: false,
      exerciseCount: setsCompleted,
    };
  }
  const dayLogs = await getWorkoutLogsForDay(dayIndex);
  return {
    ...getSessionTotals(dayLogs),
    showStrengthStats: true,
    exerciseCount: Object.keys(dayLogs).length,
  };
}

function calculateDaysSinceStart(startDateStr: string): number {
  const start = new Date(startDateStr);
  const today = new Date();

  start.setHours(0, 0, 0, 0);
  today.setHours(0, 0, 0, 0);

  const diffTime = today.getTime() - start.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  return diffDays;
}

function normalizeToLocalMidnight(d: Date): Date {
  const out = new Date(d);
  out.setHours(0, 0, 0, 0);
  return out;
}

function isTodayOnOrAfterLocalDate(target: Date): boolean {
  const today = normalizeToLocalMidnight(new Date());
  const t = normalizeToLocalMidnight(target);
  return today.getTime() >= t.getTime();
}

function mergeSessionStatuses(
  completedSessions: CompletedSessions,
  explicitStatuses: ProgramSessionStatuses
): Record<number, ProgramSessionStatus> {
  const merged: Record<number, ProgramSessionStatus> = {};
  for (const dayKey of Object.keys(completedSessions)) {
    merged[Number(dayKey)] = 'completed';
  }
  for (const [dayKey, record] of Object.entries(explicitStatuses)) {
    merged[Number(dayKey)] = record.status;
  }
  return merged;
}

export function useWorkoutScreenController() {
  const [slots, setSlots] = useState<WorkoutSlot[]>([]);
  const [currentWorkout, setCurrentWorkout] = useState<Workout | null>(null);
  const [dayIndex, setDayIndex] = useState<number | null>(null);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number | null>(null);
  /**
   * The day whose content is on screen. It follows `selectedDayIndex` once that
   * day has loaded, so the body never shows one day's workout under another.
   */
  const [loadedDayIndex, setLoadedDayIndex] = useState<number | null>(null);
  const loadedDayRef = useRef<number | null>(null);
  const dayRequestRef = useRef(0);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [workoutWeekPattern, setWorkoutWeekPattern] = useState<
    ProgramDaySplitKey[] | null
  >(null);
  const [sessionShifts, setSessionShifts] =
    useState<ProgramSessionShiftsStore | null>(null);
  const [program, setProgram] = useState<ReturnType<
    typeof getProgramById
  > | null>(null);
  const [isRestDay, setIsRestDay] = useState(false);
  const [loading, setLoading] = useState(true);
  const [swapModalVisible, setSwapModalVisible] = useState(false);
  const [copyWorkoutNotesModalVisible, setCopyWorkoutNotesModalVisible] =
    useState(false);
  const [currentSwapSlot, setCurrentSwapSlot] = useState<number | null>(null);
  const [swapRefreshCounter, setSwapRefreshCounter] = useState(0);
  const [notes, setNotes] = useState<string>('');
  const [isNotesExpanded, setIsNotesExpanded] = useState(false);
  const [restTimer, setRestTimer] = useState<RestTimerState | null>(null);
  const [intensityModalVisible, setIntensityModalVisible] = useState(false);
  const [activeSession, setActiveSession] = useState<ActiveSession | null>(
    null
  );
  const [completedSession, setCompletedSession] =
    useState<CompletedSession | null>(null);
  const [sessionStatus, setSessionStatus] =
    useState<ProgramSessionStatus | null>(null);
  const [sessionStatuses, setSessionStatuses] = useState<
    Record<number, ProgramSessionStatus>
  >({});
  const [sessionSummary, setSessionSummary] = useState<SessionSummary | null>(
    null
  );
  /** Separate from the summary, so the sheet keeps its content while closing. */
  const [sessionSummaryVisible, setSessionSummaryVisible] = useState(false);
  const summaryTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  /** Changes whenever a pending summary should no longer open. */
  const summaryRequestRef = useRef(0);

  const [moveSessionModalVisible, setMoveSessionModalVisible] = useState(false);
  const [moveSessionFromDayIndex, setMoveSessionFromDayIndex] = useState<
    number | null
  >(null);
  const [moveSessionSelectedToDayIndex, setMoveSessionSelectedToDayIndex] =
    useState<number | null>(null);
  const [isMovingSession, setIsMovingSession] = useState(false);
  const { scheduleTimerNotification, cancelTimerNotification } =
    useTimerNotification();
  const { unit: weightUnit } = useWeightUnit();
  const notesDebounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollViewRef = useRef<ComponentRef<typeof ScrollView>>(null);
  const notesInputRef = useRef<ComponentRef<typeof TextInput>>(null);
  const [keyboardHeight, setKeyboardHeight] = useState(0);
  const [notesActive, setNotesActive] = useState(false);
  const notesBlurTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [warmupModuleEnabled, setWarmupModuleEnabled] = useState(false);
  const [cooldownModuleEnabled, setCooldownModuleEnabled] = useState(false);
  const [showProgramCompleted, setShowProgramCompleted] = useState(false);

  const programRef = useRef<ReturnType<typeof getProgramById> | null>(null);
  const startDateRef = useRef<string | null>(null);
  const workoutWeekPatternRef = useRef<ProgramDaySplitKey[] | null>(null);
  const sessionShiftsRef = useRef<ProgramSessionShiftsStore | null>(null);
  const warmupModuleEnabledRef = useRef(false);
  const cooldownModuleEnabledRef = useRef(false);
  const posthog = usePostHog();

  useEffect(() => {
    programRef.current = program;
    startDateRef.current = startDate;
    workoutWeekPatternRef.current = workoutWeekPattern;
    sessionShiftsRef.current = sessionShifts;
    warmupModuleEnabledRef.current = warmupModuleEnabled;
    cooldownModuleEnabledRef.current = cooldownModuleEnabled;
  }, [
    program,
    startDate,
    workoutWeekPattern,
    sessionShifts,
    warmupModuleEnabled,
    cooldownModuleEnabled,
  ]);

  const recomputeProgramCompleted = useCallback(
    async (
      programToUse?: ReturnType<typeof getProgramById> | null,
      startISOOverride?: string | null,
      patternOverride?: ProgramDaySplitKey[] | null
    ) => {
      const p = programToUse ?? programRef.current;
      const startISO =
        startISOOverride !== undefined
          ? startISOOverride
          : startDateRef.current;
      const pattern =
        patternOverride !== undefined
          ? patternOverride
          : workoutWeekPatternRef.current;
      const shifts = sessionShiftsRef.current;

      if (!p || !startISO) {
        setShowProgramCompleted(false);
        return;
      }

      const trainingDeltas = listShiftedTrainingDayDeltasForProgram(
        p,
        startISO,
        pattern,
        shifts
      );
      if (trainingDeltas.length === 0) {
        setShowProgramCompleted(false);
        return;
      }

      const start = normalizeToLocalMidnight(new Date(startISO));
      const lastDelta = Math.max(...trainingDeltas);
      const programEndDate = new Date(start);
      programEndDate.setDate(start.getDate() + lastDelta);
      programEndDate.setHours(0, 0, 0, 0);
      const endDatePassed = isTodayOnOrAfterLocalDate(programEndDate);
      setShowProgramCompleted(endDatePassed);
    },
    []
  );

  const loadExerciseSlots = useCallback(
    async (
      workout: WorkoutV1,
      dayIdx: number,
      options?: { warmupEnabled?: boolean; cooldownEnabled?: boolean }
    ) => {
      try {
        const swaps = await getExerciseSwapsForDay(dayIdx);
        if (loadedDayRef.current !== dayIdx) return;
        const warmupEnabled =
          options?.warmupEnabled ?? warmupModuleEnabledRef.current;
        const cooldownEnabled =
          options?.cooldownEnabled ?? cooldownModuleEnabledRef.current;

        const exercises = [
          ...(warmupEnabled ? [fiveMinuteWarmup] : []),
          ...workout.exercises,
          ...(cooldownEnabled ? [fiveMinuteCooldown] : []),
        ];

        let exerciseSlotIndex = 0;

        const workoutSlots: WorkoutSlot[] = exercises.map((item) => {
          if (item.type === 'warmup') {
            return {
              type: 'warmup' as const,
              warmup: item,
            };
          } else {
            const currentIndex = exerciseSlotIndex;
            exerciseSlotIndex++;
            const swappedExerciseId = swaps[currentIndex];
            return {
              type: 'exercise' as const,
              exerciseId: swappedExerciseId || item.id,
              programExercise: item,
            };
          }
        });

        setSlots(workoutSlots);
      } catch (error) {
        console.error('Error loading exercise slots:', error);
        setSlots([]);
      }
    },
    []
  );

  const getWorkoutForDayIndex = useCallback(
    (
      programToUse: ReturnType<typeof getProgramById> | null | undefined,
      startISO: string | null,
      effectivePattern: ProgramDaySplitKey[] | null,
      dayIdx: number
    ): Workout | null => {
      if (!programToUse) return null;
      if (startISO === null) {
        return programToUse.workouts.find((w) => w.dayIndex === dayIdx) ?? null;
      }
      return getShiftedWorkoutForDaySinceStart(
        programToUse,
        startISO,
        effectivePattern,
        sessionShiftsRef.current,
        dayIdx
      );
    },
    []
  );

  const loadWorkoutForDay = useCallback(
    async (
      dayIdx: number,
      programData?: ReturnType<typeof getProgramById>,
      startISOOverride?: string | null,
      patternOverride?: ProgramDaySplitKey[] | null
    ) => {
      const programToUse = programData ?? programRef.current;
      if (!programToUse) return;

      dayRequestRef.current += 1;
      const request = dayRequestRef.current;
      const showDay = () => {
        if (loadedDayRef.current === dayIdx) return;
        loadedDayRef.current = dayIdx;
        setLoadedDayIndex(dayIdx);
        setSlots([]);
      };

      if (dayIdx < 0) {
        showDay();
        setNotes('');
        setIsNotesExpanded(false);
        setCompletedSession(null);
        setCurrentWorkout(null);
        setSlots([]);
        setIsRestDay(false);
        return;
      }

      const [savedNotes, savedCompletedSession, savedSessionStatus] =
        await Promise.all([
          getWorkoutNotes(dayIdx),
          getCompletedSession(dayIdx),
          getProgramSessionStatus(dayIdx),
        ]);
      // A newer selection won the race.
      if (request !== dayRequestRef.current) return;
      showDay();
      setNotes(savedNotes);
      setIsNotesExpanded(savedNotes.length > 0);
      setCompletedSession(savedCompletedSession);
      setSessionStatus(
        savedSessionStatus?.status ??
          (savedCompletedSession ? 'completed' : null)
      );

      const startISO =
        startISOOverride !== undefined
          ? startISOOverride
          : startDateRef.current;
      const effectivePattern =
        patternOverride !== undefined
          ? patternOverride
          : workoutWeekPatternRef.current;

      const workout = getWorkoutForDayIndex(
        programToUse,
        startISO,
        effectivePattern,
        dayIdx
      );

      if (workout) {
        setCurrentWorkout(workout);
        setIsRestDay(false);
        if (workout.format !== 'v2') {
          await loadExerciseSlots(workout, dayIdx);
        } else {
          setSlots([]);
        }
      } else {
        setIsRestDay(true);
        setCurrentWorkout(null);
        setSlots([]);
      }
    },
    [getWorkoutForDayIndex, loadExerciseSlots]
  );

  const loadWorkoutData = useCallback(async () => {
    try {
      setLoading(true);
      const [
        programId,
        savedStartDate,
        savedWeekPattern,
        savedSessionShifts,
        savedWarmupEnabled,
        savedCooldownEnabled,
        savedCompletedSessions,
        savedSessionStatuses,
      ] = await Promise.all([
        getActiveProgramId(),
        getProgramStartDate(),
        getProgramWorkoutWeekdays(),
        getProgramSessionShiftsStore(),
        getProgramWarmupModuleEnabled(),
        getProgramCooldownModuleEnabled(),
        getCompletedSessionsStore(),
        getProgramSessionStatuses(),
      ]);

      if (!programId || !savedStartDate) {
        setLoading(false);
        return;
      }

      const loadedProgram = getProgramById(programId);
      if (!loadedProgram) {
        console.error('Program not found:', programId);
        setLoading(false);
        return;
      }

      // Ensure refs are hydrated before computing any derived program state.
      // State updates propagate refs via an effect, which may not run before we
      // call `loadWorkoutForDay()` during initial app startup.
      programRef.current = loadedProgram;
      startDateRef.current = savedStartDate;
      const effectivePattern =
        savedWeekPattern && savedWeekPattern.length > 0
          ? savedWeekPattern
          : null;
      workoutWeekPatternRef.current = effectivePattern;
      sessionShiftsRef.current = savedSessionShifts;
      warmupModuleEnabledRef.current = savedWarmupEnabled;
      cooldownModuleEnabledRef.current = savedCooldownEnabled;

      setProgram(loadedProgram);
      setStartDate(savedStartDate);
      setWorkoutWeekPattern(
        savedWeekPattern && savedWeekPattern.length > 0
          ? savedWeekPattern
          : null
      );
      setSessionShifts(savedSessionShifts);
      setWarmupModuleEnabled(savedWarmupEnabled);
      setCooldownModuleEnabled(savedCooldownEnabled);
      setSessionStatuses(
        mergeSessionStatuses(savedCompletedSessions, savedSessionStatuses)
      );

      const daysSinceStart = calculateDaysSinceStart(savedStartDate);
      setDayIndex(daysSinceStart);
      setSelectedDayIndex(daysSinceStart);

      await loadWorkoutForDay(
        daysSinceStart,
        loadedProgram,
        savedStartDate,
        effectivePattern
      );

      await recomputeProgramCompleted(
        loadedProgram,
        savedStartDate,
        effectivePattern
      );
      setLoading(false);
    } catch (error) {
      console.error('Error loading workout data:', error);
      setLoading(false);
    }
  }, [loadWorkoutForDay, recomputeProgramCompleted]);

  const toggleWarmupModule = useCallback(async () => {
    const next = !warmupModuleEnabledRef.current;
    setWarmupModuleEnabled(next);
    try {
      await setProgramWarmupModuleEnabled(next);
    } catch {
      // revert on failure
      setWarmupModuleEnabled(!next);
    }
    if (selectedDayIndex !== null) {
      await loadWorkoutForDay(selectedDayIndex);
    }
  }, [loadWorkoutForDay, selectedDayIndex]);

  const toggleCooldownModule = useCallback(async () => {
    const next = !cooldownModuleEnabledRef.current;
    setCooldownModuleEnabled(next);
    try {
      await setProgramCooldownModuleEnabled(next);
    } catch {
      // revert on failure
      setCooldownModuleEnabled(!next);
    }
    if (selectedDayIndex !== null) {
      await loadWorkoutForDay(selectedDayIndex);
    }
  }, [loadWorkoutForDay, selectedDayIndex]);

  useEffect(() => {
    (async () => {
      await loadWorkoutData();
    })();
  }, [loadWorkoutData]);

  const loadRestTimerState = useCallback(async () => {
    try {
      const timer = await getRestTimer();
      if (!timer) {
        setRestTimer(null);
        await syncRestTimerSurface(null);
        return;
      }

      const endTime = timer.startedAt + timer.restTimeSeconds * 1000;
      if (timer.status === 'running' && Date.now() >= endTime) {
        const completedTimer: RestTimerState = {
          ...timer,
          status: 'completed',
          completedAt: Date.now(),
        };
        setRestTimer(completedTimer);
        await saveRestTimer(completedTimer);
        await syncRestTimerSurface(
          buildRestTimerSurfacePayload(completedTimer, 'complete')
        );
        return;
      }

      setRestTimer(timer);
      await syncRestTimerSurface(buildRestTimerSurfacePayload(timer));
    } catch (error) {
      console.error('Error loading rest timer:', error);
      setRestTimer(null);
      await syncRestTimerSurface(null);
    }
  }, []);

  useEffect(() => {
    (async () => {
      await loadRestTimerState();
    })();
  }, [loadRestTimerState]);

  const loadActiveSessionState = useCallback(async () => {
    try {
      const session = await getActiveSession();
      setActiveSession(session);
    } catch (error) {
      console.error('Error loading active session:', error);
      setActiveSession(null);
    }
  }, []);

  useEffect(() => {
    (async () => {
      await loadActiveSessionState();
    })();
  }, [loadActiveSessionState]);

  const finishSession = useCallback(async () => {
    if (!activeSession) return;

    try {
      const completedAt = Date.now();
      const duration = completedAt - activeSession.startedAt;

      const programToUse = programRef.current;
      const startISO = startDateRef.current;
      const effectivePattern = workoutWeekPatternRef.current;

      const workoutForSessionDay =
        programToUse != null
          ? getWorkoutForDayIndex(
              programToUse,
              startISO,
              effectivePattern,
              activeSession.dayIndex
            )
          : null;

      const { totalVolume, setsCompleted, showStrengthStats, exerciseCount } =
        await readSessionSummary(activeSession.dayIndex, workoutForSessionDay);

      const completed: CompletedSession = {
        dayIndex: activeSession.dayIndex,
        startedAt: activeSession.startedAt,
        completedAt,
        totalVolume,
        setsCompleted,
      };

      await saveCompletedSession(completed);
      await setProgramSessionStatus(activeSession.dayIndex, 'completed');
      await increment('program_workouts_completed');

      const durationMins = Math.max(0, Math.round(duration / 60_000));
      const wkFinish = analyticsWeekDayFromDayIndex(activeSession.dayIndex);
      const programId = programToUse?.id ?? '';

      posthog.capture(posthogEventsNames.program.sessionFinished, {
        program_id: programId,
        week: wkFinish.week,
        day: wkFinish.day,
        duration_mins: durationMins,
      });

      posthog.capture(posthogEventsNames.workout.logged, {
        workout_name: workoutForSessionDay?.label ?? 'Program workout',
        exercise_count: exerciseCount,
        duration_mins: durationMins,
      });
      await clearActiveSession();
      setActiveSession(null);
      setCompletedSession(completed);
      setSessionStatus('completed');
      setSessionStatuses((current) => ({
        ...current,
        [activeSession.dayIndex]: 'completed',
      }));
      setSessionSummary({
        duration,
        totalVolume,
        setsCompleted,
        showStrengthStats,
      });
      setSessionSummaryVisible(true);
      await recomputeProgramCompleted();
    } catch (error) {
      console.error('Error finishing session:', error);
    }
  }, [
    activeSession,
    getWorkoutForDayIndex,
    recomputeProgramCompleted,
    posthog,
  ]);

  const handleFinishSession = useCallback(() => {
    if (!activeSession) return;

    Alert.alert('Finish workout?', 'Are you sure you want to finish?', [
      { text: 'Cancel', style: 'cancel' },
      {
        text: 'Finish',
        style: 'destructive',
        onPress: () => {
          void finishSession();
        },
      },
    ]);
  }, [activeSession, finishSession]);

  const cancelPendingSummary = useCallback(() => {
    summaryRequestRef.current += 1;
    if (summaryTimerRef.current) {
      clearTimeout(summaryTimerRef.current);
      summaryTimerRef.current = null;
    }
  }, []);

  useEffect(() => cancelPendingSummary, [cancelPendingSummary]);

  /** Opens the summary after a beat, so the button's own celebration is seen. */
  const openSummarySoon = useCallback(
    async (dayIdx: number, workout: Workout) => {
      const request = summaryRequestRef.current;
      try {
        const totals = await readSessionSummary(dayIdx, workout);
        if (request !== summaryRequestRef.current) return;
        setSessionSummary({
          duration: null,
          totalVolume: totals.totalVolume,
          setsCompleted: totals.setsCompleted,
          showStrengthStats: totals.showStrengthStats,
        });
        summaryTimerRef.current = setTimeout(
          () => setSessionSummaryVisible(true),
          motion.duration.slow
        );
      } catch (error) {
        console.error('Error loading session summary:', error);
      }
    },
    []
  );

  const dismissSessionSummary = useCallback(() => {
    setSessionSummaryVisible(false);
  }, []);

  const applySessionStatus = useCallback(
    async (status: ProgramSessionStatus) => {
      if (selectedDayIndex === null || !currentWorkout) return;

      cancelPendingSummary();
      const request = summaryRequestRef.current;
      try {
        if (status === 'skipped') {
          await clearCompletedSession(selectedDayIndex);
          setCompletedSession(null);
        }

        if (activeSession?.dayIndex === selectedDayIndex) {
          await clearActiveSession();
          setActiveSession(null);
        }

        await setProgramSessionStatus(selectedDayIndex, status);
        setSessionStatus(status);
        setSessionStatuses((current) => ({
          ...current,
          [selectedDayIndex]: status,
        }));
      } catch (error) {
        console.error('Error saving program session status:', error);
        Alert.alert(
          'Unable to save',
          'The session status could not be saved. Please try again.'
        );
        return;
      }

      if (status === 'completed' && request === summaryRequestRef.current) {
        haptics.success();
        await openSummarySoon(selectedDayIndex, currentWorkout);
      }
    },
    [
      activeSession,
      cancelPendingSummary,
      currentWorkout,
      openSummarySoon,
      selectedDayIndex,
    ]
  );

  const unsetSessionStatus = useCallback(async () => {
    if (selectedDayIndex === null) return;

    cancelPendingSummary();
    try {
      await clearProgramSessionStatus(selectedDayIndex);
      // Also clear the completed-session record, otherwise the status would
      // reload as completed from the legacy fallback.
      await clearCompletedSession(selectedDayIndex);
      setCompletedSession(null);
      setSessionStatus(null);
      setSessionStatuses((current) => {
        const next = { ...current };
        delete next[selectedDayIndex];
        return next;
      });
    } catch (error) {
      console.error('Error clearing program session status:', error);
      Alert.alert(
        'Unable to save',
        'The session status could not be saved. Please try again.'
      );
    }
  }, [cancelPendingSummary, selectedDayIndex]);

  const handleMarkSessionCompleted = useCallback(() => {
    if (sessionStatus === 'completed') {
      void unsetSessionStatus();
      return;
    }
    void applySessionStatus('completed');
  }, [sessionStatus, applySessionStatus, unsetSessionStatus]);

  const handleSkipSession = useCallback(() => {
    if (sessionStatus === 'skipped') {
      void unsetSessionStatus();
      return;
    }
    Alert.alert(
      'Skip this session?',
      'This session will be marked as skipped in your program calendar.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Skip Session',
          style: 'destructive',
          onPress: () => {
            void applySessionStatus('skipped');
          },
        },
      ]
    );
  }, [sessionStatus, applySessionStatus, unsetSessionStatus]);

  const handleRedoWorkout = useCallback(async () => {
    if (selectedDayIndex === null) return;

    Alert.alert(
      'Redo this workout?',
      'This will clear your session record for this day. Your logged sets will remain.',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Redo',
          style: 'destructive',
          onPress: async () => {
            try {
              if (program?.id != null && selectedDayIndex !== null) {
                const wkRedo = analyticsWeekDayFromDayIndex(selectedDayIndex);
                posthog.capture(posthogEventsNames.program.workoutRedo, {
                  program_id: program.id,
                  week: wkRedo.week,
                  day: wkRedo.day,
                });
              }
              await clearCompletedSession(selectedDayIndex);
              await clearProgramSessionStatus(selectedDayIndex);
              setCompletedSession(null);
              setSessionStatus(null);
              setSessionStatuses((current) => {
                const next = { ...current };
                delete next[selectedDayIndex];
                return next;
              });
              await recomputeProgramCompleted();
            } catch (error) {
              console.error('Error clearing completed session:', error);
            }
          },
        },
      ]
    );
  }, [selectedDayIndex, recomputeProgramCompleted, program, posthog]);

  const handleDaySelect = async (dayIdx: number) => {
    cancelPendingSummary();
    setSelectedDayIndex(dayIdx);
    await loadWorkoutForDay(dayIdx);
    scrollViewRef.current?.scrollTo({ y: 0, animated: false });
  };

  const handleSwapClick = useCallback(
    (exerciseSlotIndex: number) => {
      const exerciseSlots = slots.filter(
        (slot): slot is ExerciseSlot => slot.type === 'exercise'
      );
      const slot = exerciseSlots[exerciseSlotIndex];
      if (program?.id && slot) {
        posthog.capture(posthogEventsNames.program.swapClick, {
          program_id: program.id,
          exercise_id: String(slot.exerciseId),
        });
      }
      setCurrentSwapSlot(exerciseSlotIndex);
      setSwapModalVisible(true);
    },
    [slots, program, posthog]
  );

  const handleRestStart = useCallback(
    async (payload: {
      dayIndex: number;
      slotIndex: number;
      exerciseId: number | null;
      restTimeSeconds: number;
    }) => {
      if (!payload.restTimeSeconds) return;
      try {
        await increment('rest_timers_started');
        posthog.capture(posthogEventsNames.timer.started, {
          timer_duration_secs: payload.restTimeSeconds,
        });
        // Prefer the gym clock for between-set rest when the provider is mounted.
        const { startStrengthRestOnGymClock } =
          await import('@/src/utils/gymTimer/strengthRestBridge');
        if (startStrengthRestOnGymClock(payload.restTimeSeconds)) {
          await cancelTimerNotification();
          await endRestTimerSurface();
          setRestTimer(null);
          await clearRestTimer();
          return;
        }
        const startedAt = Date.now();
        const newTimer: RestTimerState = {
          dayIndex: payload.dayIndex,
          slotIndex: payload.slotIndex,
          exerciseId: payload.exerciseId,
          restTimeSeconds: payload.restTimeSeconds,
          originalRestTimeSeconds: payload.restTimeSeconds,
          startedAt,
          status: 'running',
        };
        setRestTimer(newTimer);
        await scheduleTimerNotification(payload.restTimeSeconds);
        await saveRestTimer(newTimer);
        await startRestTimerSurface(buildRestTimerSurfacePayload(newTimer));
      } catch (error) {
        console.error('Error starting rest timer:', error);
      }
    },
    [scheduleTimerNotification, posthog, cancelTimerNotification]
  );

  const handleRestDismiss = useCallback(async () => {
    try {
      let timeRemainingSecs = 0;
      if (restTimer?.status === 'running') {
        const endTime = restTimer.startedAt + restTimer.restTimeSeconds * 1000;
        timeRemainingSecs = Math.max(
          0,
          Math.ceil((endTime - Date.now()) / 1000)
        );
      }
      posthog.capture(posthogEventsNames.timer.dismissed, {
        time_remaining_secs: timeRemainingSecs,
      });
      if (restTimer && restTimer.status === 'completed') {
        await increment('rest_timers_skipped');
      }
      await cancelTimerNotification();
      await endRestTimerSurface(
        restTimer
          ? buildRestTimerSurfacePayload(restTimer, 'complete')
          : undefined
      );
      setRestTimer(null);
      await clearRestTimer();
    } catch (error) {
      console.error('Error clearing rest timer:', error);
    }
  }, [cancelTimerNotification, restTimer, posthog]);

  const handleRestComplete = useCallback(async () => {
    if (!restTimer || restTimer.status === 'completed') return;
    try {
      const completedTimer: RestTimerState = {
        ...restTimer,
        status: 'completed',
        completedAt: Date.now(),
      };
      setRestTimer(completedTimer);
      await saveRestTimer(completedTimer);
      await endRestTimerSurface(
        buildRestTimerSurfacePayload(completedTimer, 'complete')
      );
    } catch (error) {
      console.error('Error completing rest timer:', error);
    }
  }, [restTimer]);

  const handleRestRestart = useCallback(async () => {
    if (!restTimer) return;
    await handleRestStart({
      dayIndex: restTimer.dayIndex,
      slotIndex: restTimer.slotIndex,
      exerciseId: restTimer.exerciseId,
      restTimeSeconds:
        restTimer.originalRestTimeSeconds ?? restTimer.restTimeSeconds,
    });
  }, [restTimer, handleRestStart]);

  const handleRestAdjust = useCallback(
    async (deltaSeconds: number) => {
      if (!restTimer || restTimer.status !== 'running') return;

      try {
        const now = Date.now();
        const currentEndTime =
          restTimer.startedAt + restTimer.restTimeSeconds * 1000;
        const currentRemainingSeconds = Math.max(
          0,
          Math.ceil((currentEndTime - now) / 1000)
        );

        const nextRemainingSeconds = currentRemainingSeconds + deltaSeconds;

        if (nextRemainingSeconds <= 0) {
          await cancelTimerNotification();
          const completedTimer: RestTimerState = {
            ...restTimer,
            status: 'completed',
            completedAt: now,
          };
          setRestTimer(completedTimer);
          await saveRestTimer(completedTimer);
          await endRestTimerSurface(
            buildRestTimerSurfacePayload(completedTimer, 'complete')
          );
          return;
        }

        const desiredEndTime = now + nextRemainingSeconds * 1000;
        const nextRestTimeSeconds = Math.max(
          1,
          Math.ceil((desiredEndTime - restTimer.startedAt) / 1000)
        );

        const updatedTimer: RestTimerState = {
          ...restTimer,
          restTimeSeconds: nextRestTimeSeconds,
        };

        setRestTimer(updatedTimer);
        await scheduleTimerNotification(nextRemainingSeconds);
        await saveRestTimer(updatedTimer);
        await updateRestTimerSurface(
          buildRestTimerSurfacePayload(updatedTimer)
        );
        if (deltaSeconds > 0) {
          posthog.capture(posthogEventsNames.timer.incremented, {
            increment_secs: deltaSeconds,
          });
        } else if (deltaSeconds < 0) {
          posthog.capture(posthogEventsNames.timer.decremented, {
            decrement_secs: Math.abs(deltaSeconds),
          });
        }
      } catch (error) {
        console.error('Error adjusting rest timer:', error);
      }
    },
    [restTimer, cancelTimerNotification, scheduleTimerNotification, posthog]
  );

  const getExerciseSlots = useCallback(() => {
    return slots.filter(
      (slot): slot is ExerciseSlot => slot.type === 'exercise'
    );
  }, [slots]);

  const handleNotesChange = useCallback(
    (text: string) => {
      setNotes(text);

      if (notesDebounceRef.current) {
        clearTimeout(notesDebounceRef.current);
      }

      notesDebounceRef.current = setTimeout(async () => {
        if (selectedDayIndex !== null) {
          try {
            await saveWorkoutNotes(selectedDayIndex, text);
          } catch (error) {
            console.error('Error saving notes:', error);
          }
        }
      }, 500);
    },
    [selectedDayIndex]
  );

  const handleApplyCopiedWorkoutNotes = useCallback(
    (text: string) => {
      setIsNotesExpanded(true);
      handleNotesChange(text);
    },
    [handleNotesChange]
  );

  const handleExportWorkoutText = useCallback(async () => {
    if (selectedDayIndex === null || !currentWorkout || slots.length === 0) {
      return;
    }

    try {
      const dayLogs = await getWorkoutLogsForDay(selectedDayIndex);
      const text = buildWorkoutExportText(
        currentWorkout.label,
        slots,
        dayLogs,
        weightUnit
      );

      if (!text) {
        Alert.alert(
          'Nothing to export',
          'Log at least one set to export your workout.'
        );
        return;
      }

      const shareResult = await Share.share({ message: text });
      if (shareResult.action === 'sharedAction') {
        if (program?.id) {
          posthog.capture(posthogEventsNames.program.exported, {
            program_id: program.id,
          });
        }
      }
    } catch (error) {
      console.error('Error exporting workout text:', error);
      Alert.alert(
        'Export failed',
        'Could not export workout. Please try again.'
      );
    }
  }, [selectedDayIndex, currentWorkout, slots, weightUnit, program, posthog]);

  useEffect(() => {
    return () => {
      if (notesDebounceRef.current) {
        clearTimeout(notesDebounceRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const showEvent = 'keyboardWillShow';
    const hideEvent = 'keyboardWillHide';
    const showSub = Keyboard.addListener(showEvent, (e) =>
      setKeyboardHeight(e.endCoordinates.height)
    );
    const hideSub = Keyboard.addListener(hideEvent, () => setKeyboardHeight(0));
    return () => {
      showSub.remove();
      hideSub.remove();
      if (notesBlurTimer.current) clearTimeout(notesBlurTimer.current);
    };
  }, []);

  const handleNotesFocus = useCallback(() => {
    if (notesBlurTimer.current) clearTimeout(notesBlurTimer.current);
    setNotesActive(true);
    setTimeout(() => {
      scrollViewRef.current?.scrollToEnd({ animated: true });
    }, 100);
  }, []);

  const handleNotesBlur = useCallback(() => {
    notesBlurTimer.current = setTimeout(() => setNotesActive(false), 200);
  }, []);

  const handleNotesDone = useCallback(() => {
    setNotesActive(false);
    Keyboard.dismiss();
  }, []);

  const toggleNotesExpanded = useCallback(() => {
    setIsNotesExpanded((prev) => {
      const next = !prev;
      if (!next) {
        notesInputRef.current?.blur();
        Keyboard.dismiss();
      }
      return next;
    });
  }, []);

  const workoutDayIndices = useMemo(() => {
    if (!program || !startDate) {
      return [];
    }
    return listShiftedTrainingDayDeltasForProgram(
      program,
      startDate,
      workoutWeekPattern,
      sessionShifts
    );
  }, [program, startDate, workoutWeekPattern, sessionShifts]);

  const moveSessionOptions = useMemo(() => {
    if (
      moveSessionFromDayIndex === null ||
      !program ||
      !startDate ||
      !workoutWeekPattern
    ) {
      return [];
    }

    const weekIndex = Math.floor(moveSessionFromDayIndex / 7);
    const weekStart = weekIndex * 7;
    const start = new Date(startDate);
    start.setHours(0, 0, 0, 0);

    const weekdayLabelForDayIndex = (dayIdx: number): string => {
      const d = new Date(start);
      d.setDate(d.getDate() + dayIdx);
      const labels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
      return labels[d.getDay()] ?? '•';
    };

    const dateLabelForDayIndex = (dayIdx: number): string => {
      const d = new Date(start);
      d.setDate(d.getDate() + dayIdx);
      const day = d.getDate();
      const suffix = ['th', 'st', 'nd', 'rd'][
        day % 10 > 3 || Math.floor((day % 100) / 10) === 1 ? 0 : day % 10
      ];
      return `${day}${suffix}`;
    };

    return Array.from({ length: 7 }, (_, i) => {
      const dayIdx = weekStart + i;
      const workout = getShiftedWorkoutForDaySinceStart(
        program,
        startDate,
        workoutWeekPattern,
        sessionShifts,
        dayIdx
      );
      return {
        dayIndex: dayIdx,
        weekdayLabel: weekdayLabelForDayIndex(dayIdx),
        dateLabel: dateLabelForDayIndex(dayIdx),
        isFromDay: dayIdx === moveSessionFromDayIndex,
        isFreeDay: dayIdx >= 0 && workout === null,
      };
    });
  }, [
    moveSessionFromDayIndex,
    program,
    startDate,
    workoutWeekPattern,
    sessionShifts,
  ]);

  const resetMoveSessionModalState = useCallback(() => {
    setMoveSessionModalVisible(false);
    setMoveSessionFromDayIndex(null);
    setMoveSessionSelectedToDayIndex(null);
  }, []);

  const openMoveSessionModal = useCallback(() => {
    const from = selectedDayIndex;
    const p = programRef.current;
    const startISO = startDateRef.current;
    const pattern = workoutWeekPatternRef.current;
    if (from === null || !p || !startISO || !pattern || pattern.length === 0) {
      return;
    }
    const workout = getShiftedWorkoutForDaySinceStart(
      p,
      startISO,
      pattern,
      sessionShiftsRef.current,
      from
    );
    if (!workout) {
      return;
    }

    const wk = analyticsWeekDayFromDayIndex(from);
    posthog.capture(posthogEventsNames.program.moveSessionOpened, {
      program_id: p.id ?? '',
      from_week: wk.week,
      from_day: wk.day,
      from_day_index: from,
    });
    cancelPendingSummary();
    setMoveSessionFromDayIndex(from);
    setMoveSessionSelectedToDayIndex(null);
    setMoveSessionModalVisible(true);
  }, [cancelPendingSummary, selectedDayIndex, posthog]);

  const closeMoveSessionModal = useCallback(() => {
    const from = moveSessionFromDayIndex;
    const p = programRef.current;
    if (from !== null && p) {
      const wk = analyticsWeekDayFromDayIndex(from);
      posthog.capture(posthogEventsNames.program.moveSessionCancelled, {
        program_id: p.id ?? '',
        from_week: wk.week,
        from_day: wk.day,
        from_day_index: from,
      });
    }
    resetMoveSessionModalState();
  }, [moveSessionFromDayIndex, posthog, resetMoveSessionModalState]);

  const confirmMoveSession = useCallback(async () => {
    const from = moveSessionFromDayIndex;
    const to = moveSessionSelectedToDayIndex;
    const p = programRef.current;
    const startISO = startDateRef.current;
    const pattern = workoutWeekPatternRef.current;

    if (from === null || to === null || !p || !startISO || !pattern) {
      return;
    }
    if (Math.floor(from / 7) !== Math.floor(to / 7)) {
      return;
    }

    const fromWorkout = getShiftedWorkoutForDaySinceStart(
      p,
      startISO,
      pattern,
      sessionShiftsRef.current,
      from
    );
    const toWorkout = getShiftedWorkoutForDaySinceStart(
      p,
      startISO,
      pattern,
      sessionShiftsRef.current,
      to
    );
    if (!fromWorkout || toWorkout) {
      return;
    }

    try {
      setIsMovingSession(true);

      const wkFrom = analyticsWeekDayFromDayIndex(from);
      const wkTo = analyticsWeekDayFromDayIndex(to);
      posthog.capture(posthogEventsNames.program.moveSessionConfirmClicked, {
        program_id: p.id ?? '',
        from_week: wkFrom.week,
        from_day: wkFrom.day,
        from_day_index: from,
        to_week: wkTo.week,
        to_day: wkTo.day,
        to_day_index: to,
      });

      await moveProgramDayData(from, to);
      await appendProgramSessionShift({
        weekIndex: Math.floor(from / 7),
        fromDayIndex: from,
        toDayIndex: to,
        movedAt: Date.now(),
      });

      const nextShifts = await getProgramSessionShiftsStore();
      sessionShiftsRef.current = nextShifts;
      setSessionShifts(nextShifts);
      setSessionStatuses((current) => {
        const next = { ...current };
        const movedStatus = next[from];
        delete next[from];
        if (movedStatus) {
          next[to] = movedStatus;
        }
        return next;
      });

      setSelectedDayIndex(to);
      setSwapRefreshCounter((prev) => prev + 1);
      await loadWorkoutForDay(to, p, startISO, pattern);
      await recomputeProgramCompleted(p, startISO, pattern);

      const nextActive = await getActiveSession();
      setActiveSession(nextActive);

      posthog.capture(posthogEventsNames.program.moveSessionSucceeded, {
        program_id: p.id ?? '',
        from_week: wkFrom.week,
        from_day: wkFrom.day,
        from_day_index: from,
        to_week: wkTo.week,
        to_day: wkTo.day,
        to_day_index: to,
      });
    } catch (error) {
      console.error('Error moving session:', error);
      const wkFrom = analyticsWeekDayFromDayIndex(from);
      const wkTo = analyticsWeekDayFromDayIndex(to);
      posthog.capture(posthogEventsNames.program.moveSessionFailed, {
        program_id: p.id ?? '',
        from_week: wkFrom.week,
        from_day: wkFrom.day,
        from_day_index: from,
        to_week: wkTo.week,
        to_day: wkTo.day,
        to_day_index: to,
      });
      Alert.alert('Error', 'Failed to move session. Please try again.');
    } finally {
      resetMoveSessionModalState();
      setIsMovingSession(false);
    }
  }, [
    moveSessionFromDayIndex,
    moveSessionSelectedToDayIndex,
    loadWorkoutForDay,
    recomputeProgramCompleted,
    resetMoveSessionModalState,
    posthog,
  ]);

  const closeSwapModal = useCallback(() => {
    setSwapModalVisible(false);
    setCurrentSwapSlot(null);
  }, []);

  const openCopyWorkoutNotesModal = useCallback(() => {
    const p = programRef.current;
    if (selectedDayIndex !== null && p) {
      const wk = analyticsWeekDayFromDayIndex(selectedDayIndex);
      posthog.capture(posthogEventsNames.app.notesCopyModalOpened, {
        program_id: p.id ?? '',
        week: wk.week,
        day: wk.day,
        day_index: selectedDayIndex,
      });
    }
    setCopyWorkoutNotesModalVisible(true);
  }, [posthog, selectedDayIndex]);

  const closeCopyWorkoutNotesModal = useCallback(() => {
    const p = programRef.current;
    if (selectedDayIndex !== null && p) {
      const wk = analyticsWeekDayFromDayIndex(selectedDayIndex);
      posthog.capture(posthogEventsNames.app.notesCopyModalClosed, {
        program_id: p.id ?? '',
        week: wk.week,
        day: wk.day,
        day_index: selectedDayIndex,
      });
    }
    setCopyWorkoutNotesModalVisible(false);
  }, [posthog, selectedDayIndex]);

  const onSwapClearData = useCallback(async () => {
    if (selectedDayIndex !== null) {
      await loadWorkoutForDay(selectedDayIndex);
      setSwapRefreshCounter((prev) => prev + 1);
    }
  }, [selectedDayIndex, loadWorkoutForDay]);

  return {
    slots,
    currentWorkout,
    dayIndex,
    selectedDayIndex,
    loadedDayIndex,
    startDate,
    program,
    isRestDay,
    loading,
    swapModalVisible,
    copyWorkoutNotesModalVisible,
    openCopyWorkoutNotesModal,
    closeCopyWorkoutNotesModal,
    currentSwapSlot,
    swapRefreshCounter,
    notes,
    isNotesExpanded,
    restTimer,
    intensityModalVisible,
    setIntensityModalVisible,
    activeSession,
    completedSession,
    sessionStatus,
    sessionStatuses,
    sessionSummary,
    sessionSummaryVisible,
    dismissSessionSummary,
    keyboardHeight,
    notesActive,
    scrollViewRef,
    notesInputRef,
    workoutDayIndices,
    workoutWeekPattern,
    moveSessionModalVisible,
    moveSessionFromDayIndex,
    moveSessionOptions,
    moveSessionSelectedToDayIndex,
    setMoveSessionSelectedToDayIndex,
    openMoveSessionModal,
    closeMoveSessionModal,
    confirmMoveSession,
    isMovingSession,
    warmupModuleEnabled,
    cooldownModuleEnabled,
    toggleWarmupModule,
    toggleCooldownModule,
    showProgramCompleted,
    loadWorkoutForDay,
    loadWorkoutData,
    handleFinishSession,
    handleMarkSessionCompleted,
    handleSkipSession,
    handleRedoWorkout,
    handleDaySelect,
    handleSwapClick,
    handleRestStart,
    handleRestDismiss,
    handleRestComplete,
    handleRestRestart,
    handleRestAdjust,
    getExerciseSlots,
    handleNotesChange,
    handleApplyCopiedWorkoutNotes,
    handleExportWorkoutText,
    handleNotesFocus,
    handleNotesBlur,
    handleNotesDone,
    toggleNotesExpanded,
    closeSwapModal,
    onSwapClearData,
  };
}
