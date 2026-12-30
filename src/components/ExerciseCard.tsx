import { GlossaryText } from '@/src/components/glossary/GlossaryText';
import { ExerciseVideoPlayButton } from '@/src/components/exercise/ExerciseVideoPlayButton';
import {
  ActionChip,
  AnimatedNumber,
  IconButton,
  ProgressBar,
  Tag,
} from '@/src/components/ds';
import { ExerciseCompleteMark } from '@/src/components/ExerciseCompleteMark';
import {
  NextSetHighlight,
  type SetRowLayout,
} from '@/src/components/NextSetHighlight';
import { PBDetectedModal } from '@/src/components/PBDetectedModal';
import { color } from '@/src/constants/tokens';
import { useSubscription } from '@/src/hooks/use-subscription';
import { useToast } from '@/src/hooks/toast-context';
import { useExerciseCardState } from '@/src/hooks/useExerciseCardState';
import { useLargeText } from '@/src/hooks/useLargeText';
import { useWeightUnit } from '@/src/hooks/useWeightUnit';
import { Ionicons } from '@expo/vector-icons';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { getExerciseById } from '../data/exercises';
import type { Exercise as ProgramExercise } from '../types/program';
import { getAutoRestTimersEnabled } from '../utils/storage';
import { haptics } from '../utils/haptics';
import { formatWeightFromKg } from '../utils/weightUnits';
import { exerciseHasVideo } from '../utils/youtube';
import { ExerciseCardSetRow } from './ExerciseCardSetRow';
import { exerciseCardStyles as styles } from './exerciseCardStyles';

export type RestTimerStartPayload = {
  dayIndex: number;
  slotIndex: number;
  exerciseId: number | null;
  restTimeSeconds: number;
};

type ExerciseCardProps = {
  exerciseId: number | null;
  programExercise: ProgramExercise | null;
  slotNumber: number;
  dayIndex: number | null;
  slotIndex: number;
  onSwap: () => void;
  onRestStart: (payload: RestTimerStartPayload) => void;
  onRestDismiss: () => void;
  onSetReorderDragChange?: (dragging: boolean) => void;
  /** The first unfinished exercise of the session: its next set is highlighted. */
  isCurrent?: boolean;
  /** Reports whether every set is logged, once loaded and whenever it changes. */
  onCompletionChange?: (slotIndex: number, isComplete: boolean) => void;
};

/** Coaching notes longer than this are clamped behind "Show more". */
const LONG_NOTES_LENGTH = 180;
const CLAMPED_NOTES_LINES = 3;

function formatRestTime(seconds: number): string {
  if (seconds < 60) {
    return `${seconds}s`;
  }
  const minutes = Math.floor(seconds / 60);
  const remainder = seconds % 60;
  return `${minutes}:${remainder.toString().padStart(2, '0')}`;
}

export const ExerciseCard: React.FC<ExerciseCardProps> = ({
  exerciseId,
  programExercise,
  slotNumber,
  dayIndex,
  slotIndex,
  onSwap,
  onRestStart,
  onRestDismiss,
  onSetReorderDragChange,
  isCurrent = false,
  onCompletionChange,
}) => {
  const { isPro } = useSubscription();
  const { unit: weightUnit } = useWeightUnit();
  const { showToast } = useToast();
  const largeText = useLargeText();
  const exercise = exerciseId ? getExerciseById(exerciseId) : null;
  const rowHeightsRef = useRef<Record<number, number>>({});
  const [rowLayouts, setRowLayouts] = useState<Record<number, SetRowLayout>>(
    {}
  );
  /** The set last tapped, so loaded and reordered sets don't celebrate. */
  const [lastTappedSet, setLastTappedSet] = useState<number | null>(null);
  const [lastAddedSet, setLastAddedSet] = useState<number | null>(null);
  const [reorderMode, setReorderMode] = useState(false);
  const [notesExpanded, setNotesExpanded] = useState(false);

  const {
    weights,
    reps,
    rpes,
    setStates,
    isLoaded,
    loading,
    remainingSwaps,
    numberOfSets,
    restTimeSeconds,
    handleWeightChange,
    handleRepsChange,
    handleRpeChange,
    handleToggleSetState,
    handleClearSetState,
    handleReorderSets,
    decrementSets,
    incrementSets,
    pbPrompt,
    dismissPbPrompt,
    confirmPbPrompt,
    exercisePbChip,
  } = useExerciseCardState({
    isPro,
    exerciseId,
    programExercise,
    dayIndex,
    slotIndex,
    exerciseLoggingType: exercise?.logging_type ?? 'reps_and_weight',
    weightUnit,
  });

  // Keep the last prompt so the dialog still has content while it fades out.
  const [shownPb, setShownPb] = useState(pbPrompt);
  if (pbPrompt && pbPrompt !== shownPb) {
    setShownPb(pbPrompt);
  }

  useEffect(() => {
    if (pbPrompt) {
      haptics.achievement();
    }
  }, [pbPrompt]);

  const setIndexes = Array.from({ length: numberOfSets }, (_, i) => i);
  const loggedSetCount = setIndexes.filter(
    (i) => setStates.get(i) !== undefined
  ).length;
  const isComplete = loggedSetCount === numberOfSets;

  useEffect(() => {
    if (isLoaded) {
      onCompletionChange?.(slotIndex, isComplete);
    }
  }, [onCompletionChange, slotIndex, isComplete, isLoaded]);

  const isSwapped =
    exerciseId !== null &&
    programExercise !== null &&
    exerciseId !== programExercise.id;

  const handleRowLayout = useCallback(
    (setIndex: number, layout: SetRowLayout) => {
      if (layout.height > 0) {
        rowHeightsRef.current[setIndex] = layout.height;
        setRowLayouts((prev) => ({ ...prev, [setIndex]: layout }));
      }
    },
    []
  );

  const handleDragStart = useCallback(
    (_setIndex: number) => {
      onSetReorderDragChange?.(true);
    },
    [onSetReorderDragChange]
  );

  const handleDragEnd = useCallback(
    (fromIndex: number, translationY: number) => {
      onSetReorderDragChange?.(false);
      if (numberOfSets <= 1) {
        return;
      }
      const rowHeight = rowHeightsRef.current[fromIndex] ?? 64;
      const delta = Math.round(translationY / rowHeight);
      const toIndex = Math.max(
        0,
        Math.min(numberOfSets - 1, fromIndex + delta)
      );
      if (toIndex !== fromIndex) {
        setLastTappedSet(null);
        void handleReorderSets(fromIndex, toIndex);
      }
    },
    [handleReorderSets, numberOfSets, onSetReorderDragChange]
  );

  if (!exercise) {
    return (
      <View style={[styles.card, styles.emptySlot]}>
        <Text style={styles.emptySlotLabel}>Slot {slotNumber}: empty</Text>
        <ActionChip
          label="Add exercise"
          icon="add"
          tone="gold"
          onPress={onSwap}
        />
      </View>
    );
  }

  const weightLabel = `${
    exercise.logging_type === 'reps' ? 'Added weight' : 'Weight'
  } (${weightUnit})`;
  const repsLabel = exercise.logging_type === 'time' ? 'Time (s)' : 'Reps';

  let repRangeText: string | null = null;
  let repsPlaceholder: string | undefined;

  // `setScheme` lifts (e.g. 5/3/1) vary reps per set, so the single header chip
  // would be misleading - each set row shows its own target instead.
  if (!programExercise?.hideReps && !programExercise?.setScheme) {
    if (programExercise?.isAmrap) {
      repRangeText = 'Max reps (AMRAP)';
      repsPlaceholder = 'Max';
    } else if (programExercise?.repRange) {
      const [min, max] = programExercise.repRange;
      const unit = exercise.logging_type === 'time' ? 'seconds' : 'reps';
      const range = min === max ? `${min}` : `${min}–${max}`;
      repRangeText = `${range} ${unit}`;
      repsPlaceholder = range;
    }
  }

  const additionalHeader =
    !isSwapped && programExercise?.additionalHeader
      ? programExercise.additionalHeader
      : null;
  const metaParts = [repRangeText, exercisePbChip].filter(
    (part): part is string => !!part
  );
  const description = isSwapped
    ? exercise.description
    : (programExercise?.additionalDescription ?? exercise.description);
  const notesAreLong = (description?.length ?? 0) > LONG_NOTES_LENGTH;

  const firstUnloggedSet = setIndexes.findIndex(
    (i) => setStates.get(i) === undefined
  );
  const canReorder = reorderMode && numberOfSets > 1;
  // One glow at a time: this exercise is next, or is already under way (e.g. a superset).
  const isUnderWay = isCurrent || loggedSetCount > 0;
  const highlightedRow =
    isUnderWay && !canReorder && firstUnloggedSet !== -1
      ? (rowLayouts[firstUnloggedSet] ?? null)
      : null;

  const handleAddSet = () => {
    setLastAddedSet(numberOfSets);
    void incrementSets();
  };

  const handleToggle = async (idx: number) => {
    setLastTappedSet(idx);
    const nextState = await handleToggleSetState(idx);
    if (nextState !== 'completed') return;

    let startedRest = false;
    if (restTimeSeconds && dayIndex !== null) {
      const autoTimersEnabled = await getAutoRestTimersEnabled();
      if (autoTimersEnabled) {
        const isLastSet = idx === numberOfSets - 1;
        if (isLastSet) {
          onRestDismiss();
        } else {
          onRestStart({
            dayIndex,
            slotIndex,
            exerciseId,
            restTimeSeconds,
          });
          startedRest = true;
        }
      }
    }

    showToast({
      message: `${exercise.name}, set ${idx + 1} logged`,
      icon: 'checkmark-circle',
      action: {
        label: 'Undo',
        onPress: () => {
          void handleClearSetState(idx);
          if (startedRest) {
            onRestDismiss();
          }
        },
      },
    });
  };

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <GlossaryText
          text={exercise.name}
          style={styles.exerciseName}
          accessibilityRole="header"
        />
        {additionalHeader || metaParts.length > 0 ? (
          <Text style={styles.metaLine}>
            {additionalHeader ? (
              <GlossaryText
                text={additionalHeader}
                style={styles.metaLineAccent}
              />
            ) : null}
            {additionalHeader && metaParts.length > 0 ? ' · ' : ''}
            {metaParts.length > 0 ? (
              <GlossaryText
                text={metaParts.join(' · ')}
                style={styles.metaLine}
              />
            ) : null}
          </Text>
        ) : null}
        {exerciseHasVideo(exercise) || isSwapped ? (
          <View style={styles.actionRow}>
            <ExerciseVideoPlayButton exerciseId={exercise.id} />
            {isSwapped ? <Tag label="Swapped" /> : null}
          </View>
        ) : null}
        {description ? (
          <View style={styles.notes}>
            <GlossaryText
              text={description}
              style={styles.notesText}
              numberOfLines={
                notesAreLong && !notesExpanded ? CLAMPED_NOTES_LINES : undefined
              }
            />
            {notesAreLong ? (
              <Pressable
                onPress={() => setNotesExpanded((prev) => !prev)}
                style={styles.notesToggle}
                accessibilityRole="button"
                accessibilityState={{ expanded: notesExpanded }}
                accessibilityLabel={
                  notesExpanded
                    ? 'Show less coaching notes'
                    : 'Show more coaching notes'
                }
              >
                <Text style={styles.notesToggleText}>
                  {notesExpanded ? 'Show less' : 'Show more'}
                </Text>
              </Pressable>
            ) : null}
          </View>
        ) : null}
      </View>

      <View style={styles.setsHeader}>
        <View style={styles.setsTitleRow}>
          <GlossaryText text="Sets" style={styles.setsTitle} />
          {isComplete ? (
            <ExerciseCompleteMark celebrate={lastTappedSet !== null} />
          ) : null}
        </View>
        <View style={styles.setControls}>
          <IconButton
            icon="remove"
            onPress={() => void decrementSets()}
            disabled={numberOfSets <= 1}
            accessibilityLabel={`Remove a set from ${exercise.name}`}
          />
          <View style={styles.setCount}>
            <AnimatedNumber
              value={numberOfSets}
              style={styles.setCountText}
              accessibilityLabel={`${numberOfSets} sets`}
            />
          </View>
          <IconButton
            icon="add"
            onPress={handleAddSet}
            accessibilityLabel={`Add a set to ${exercise.name}`}
          />
          {restTimeSeconds && dayIndex !== null ? (
            <IconButton
              icon="time-outline"
              iconColor={color.gold}
              onPress={() =>
                onRestStart({
                  dayIndex,
                  slotIndex,
                  exerciseId,
                  restTimeSeconds,
                })
              }
              accessibilityLabel={`Start rest timer, ${formatRestTime(restTimeSeconds)}`}
            />
          ) : null}
          {numberOfSets > 1 ? (
            <IconButton
              icon="swap-vertical"
              iconColor={reorderMode ? color.gold : color.textSecondary}
              onPress={() => setReorderMode((prev) => !prev)}
              accessibilityLabel="Reorder sets"
              selected={reorderMode}
            />
          ) : null}
        </View>
      </View>

      <ProgressBar
        progress={loggedSetCount / numberOfSets}
        tone={isComplete ? 'success' : 'gold'}
        accessibilityLabel={`${exercise.name} progress`}
        accessibilityValueText={`${loggedSetCount} of ${numberOfSets} sets logged`}
      />

      {largeText ? null : (
        <View
          style={styles.columnHeaders}
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
        >
          {canReorder ? (
            <View style={styles.columnSetIcon}>
              <Ionicons name="reorder-three" size={18} color={color.gold} />
            </View>
          ) : (
            <Text style={[styles.columnLabel, styles.columnSet]}>Set</Text>
          )}
          <Text style={[styles.columnLabel, styles.columnFlex]}>
            {`Weight (${weightUnit})`}
          </Text>
          <GlossaryText
            text={repsLabel}
            style={[styles.columnLabel, styles.columnReps]}
          />
          <GlossaryText
            text="RPE"
            style={[styles.columnLabel, styles.columnRpe]}
          />
          <View style={styles.columnCheck} />
        </View>
      )}

      <View style={styles.setRows}>
        <NextSetHighlight target={highlightedRow} />
        {setIndexes.map((setIndex) => (
          <ExerciseCardSetRow
            key={setIndex}
            setIndex={setIndex}
            exerciseName={exercise.name}
            loggingType={exercise.logging_type}
            weightLabel={weightLabel}
            weightUnitLabel={weightUnit}
            weightValue={weights[setIndex] || ''}
            repsValue={reps[setIndex] || ''}
            rpeValue={rpes[setIndex] || ''}
            setState={setStates.get(setIndex)}
            isActive={!canReorder && setIndex === firstUnloggedSet}
            isHighlighted={
              isUnderWay && !canReorder && setIndex === firstUnloggedSet
            }
            celebrate={setIndex === lastTappedSet}
            enter={setIndex === lastAddedSet}
            repsPlaceholder={repsPlaceholder}
            loading={loading}
            canLog={!!reps[setIndex]}
            canReorder={canReorder}
            onWeightChange={handleWeightChange}
            onRepsChange={handleRepsChange}
            onRpeChange={handleRpeChange}
            onToggleSetState={(idx) => void handleToggle(idx)}
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            onRowLayout={handleRowLayout}
          />
        ))}
      </View>

      {programExercise?.canSwap !== false ? (
        <View style={styles.footer}>
          <ActionChip
            label={
              isPro
                ? 'Swap exercise'
                : `Swap exercise${
                    remainingSwaps !== null ? ` (${remainingSwaps} left)` : ''
                  }`
            }
            icon="swap-horizontal"
            tone="gold"
            onPress={onSwap}
          />
        </View>
      ) : null}

      {shownPb ? (
        <PBDetectedModal
          visible={pbPrompt !== null}
          exerciseName={exercise.name}
          primaryTier={shownPb.primaryTier}
          weightText={formatWeightFromKg(shownPb.weight, weightUnit)}
          newRecords={shownPb.newRecords}
          onDismiss={dismissPbPrompt}
          onUpdate={confirmPbPrompt}
        />
      ) : null}
    </View>
  );
};
