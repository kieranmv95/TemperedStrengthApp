import { NumberField, SetCheckButton } from '@/src/components/ds';
import type { SetRowLayout } from '@/src/components/NextSetHighlight';
import { SetRowSweep } from '@/src/components/SetRowSweep';
import { color, motion } from '@/src/constants/tokens';
import { useLargeText } from '@/src/hooks/useLargeText';
import { useMotion } from '@/src/hooks/useMotion';
import type { Exercise } from '@/src/types/exercise';
import { Ionicons } from '@expo/vector-icons';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { exerciseCardStyles as styles } from './exerciseCardStyles';

type ExerciseCardSetRowProps = {
  setIndex: number;
  /** Prefixes accessible names, e.g. "Snatch set 2 Weight (kg)". */
  exerciseName: string;
  loggingType: Exercise['logging_type'];
  /** Visible label for the weight field, e.g. "Weight (kg)". */
  weightLabel: string;
  weightUnitLabel: string;
  weightValue: string;
  repsValue: string;
  rpeValue: string;
  setState: 'completed' | 'failed' | undefined;
  /** The next set to log: its set number is highlighted. */
  isActive: boolean;
  /** The glowing highlight is behind this row. */
  isHighlighted: boolean;
  /** This row was the last one tapped, so its completion is worth celebrating. */
  celebrate: boolean;
  /** The row was just added by the user, so it fades and drops into place. */
  enter: boolean;
  repsPlaceholder?: string;
  loading: boolean;
  canLog: boolean;
  /** Reorder mode: shows the drag handle in place of the set number. */
  canReorder: boolean;
  onWeightChange: (setIndex: number, value: string) => void;
  onRepsChange: (setIndex: number, value: string) => void;
  onRpeChange: (setIndex: number, value: string) => void;
  onToggleSetState: (setIndex: number) => void;
  onDragStart: (setIndex: number) => void;
  onDragEnd: (setIndex: number, translationY: number) => void;
  onRowLayout: (setIndex: number, layout: SetRowLayout) => void;
};

export function ExerciseCardSetRow({
  setIndex,
  exerciseName,
  loggingType,
  weightLabel,
  weightUnitLabel,
  weightValue,
  repsValue,
  rpeValue,
  setState,
  isActive,
  isHighlighted,
  celebrate,
  enter,
  repsPlaceholder,
  loading,
  canLog,
  canReorder,
  onWeightChange,
  onRepsChange,
  onRpeChange,
  onToggleSetState,
  onDragStart,
  onDragEnd,
  onRowLayout,
}: ExerciseCardSetRowProps) {
  const isRepsOnly = loggingType === 'reps';
  const isTime = loggingType === 'time';
  const largeText = useLargeText();
  const hasWeight = weightValue.trim().length > 0;
  const [showWeight, setShowWeight] = useState(!isRepsOnly || hasWeight);
  const [prevIsRepsOnly, setPrevIsRepsOnly] = useState(isRepsOnly);
  const [prevWeightValue, setPrevWeightValue] = useState(weightValue);
  const showOptionalWeightReset = isRepsOnly && showWeight;
  const motionHelpers = useMotion();
  const hasEntered = useRef(!enter);
  const entrance = useSharedValue(enter ? 0 : 1);
  const translateY = useSharedValue(0);
  const dragging = useSharedValue(0);
  const [rowWidth, setRowWidth] = useState(0);
  const [prevSetState, setPrevSetState] = useState(setState);
  const [sweepCount, setSweepCount] = useState(0);
  const setNumber = setIndex + 1;
  const context = `${exerciseName} set ${setNumber}`;
  const fieldState =
    setState === 'completed'
      ? 'completed'
      : setState === 'failed'
        ? 'failed'
        : 'default';

  // Reveal the weight field when the logging type or weight changes (adjusted
  // during render rather than in an effect).
  if (isRepsOnly !== prevIsRepsOnly || weightValue !== prevWeightValue) {
    setPrevIsRepsOnly(isRepsOnly);
    setPrevWeightValue(weightValue);
    if (!isRepsOnly || hasWeight) {
      setShowWeight(true);
    }
  }

  if (setState !== prevSetState) {
    setPrevSetState(setState);
    if (setState === 'completed' && celebrate) {
      setSweepCount((count) => count + 1);
    }
  }

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .activateAfterLongPress(180)
        .enabled(canReorder && !loading)
        .onStart(() => {
          dragging.set(1);
          runOnJS(onDragStart)(setIndex);
        })
        .onUpdate((event) => {
          translateY.set(event.translationY);
        })
        .onEnd((event) => {
          dragging.set(0);
          translateY.set(0);
          runOnJS(onDragEnd)(setIndex, event.translationY);
        })
        .onFinalize(() => {
          // Interrupted after activate (no onEnd): release scroll lock.
          if (dragging.get() === 1) {
            dragging.set(0);
            translateY.set(0);
            runOnJS(onDragEnd)(setIndex, 0);
          }
        }),
    [
      canReorder,
      loading,
      onDragEnd,
      onDragStart,
      setIndex,
      dragging,
      translateY,
    ]
  );

  useEffect(() => {
    if (hasEntered.current) {
      return;
    }
    hasEntered.current = true;
    entrance.set(motionHelpers.fade(1, 'base'));
  }, [entrance, motionHelpers]);

  const entranceOffset = motionHelpers.reduceMotion ? 0 : motion.entranceOffset;

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      {
        translateY: translateY.value - entranceOffset * (1 - entrance.get()),
      },
    ],
    zIndex: dragging.value ? 20 : 0,
    elevation: dragging.value ? 4 : 0,
    opacity: dragging.value ? 0.92 : entrance.get(),
  }));

  const weightField = showWeight ? (
    <View style={showOptionalWeightReset ? styles.weightWithRemove : null}>
      {showOptionalWeightReset ? (
        <Pressable
          onPress={() => {
            onWeightChange(setIndex, '');
            setShowWeight(false);
          }}
          disabled={loading}
          style={styles.dragHandle}
          accessibilityRole="button"
          accessibilityLabel={`Remove added weight from ${context}`}
        >
          <Ionicons
            name="trash-outline"
            size={18}
            color={color.textSecondary}
          />
        </Pressable>
      ) : null}
      <View style={styles.fieldFlex}>
        <NumberField
          label={weightLabel}
          accessibilityContext={context}
          value={weightValue}
          onChangeText={(value) => onWeightChange(setIndex, value)}
          placeholder={weightUnitLabel}
          allowDecimal
          showLabel={largeText}
          state={fieldState}
          editable={!loading}
        />
      </View>
    </View>
  ) : (
    <Pressable
      onPress={() => setShowWeight(true)}
      disabled={loading}
      style={styles.addWeightButton}
      accessibilityRole="button"
      accessibilityLabel={`Add weight to ${context}`}
    >
      <Text style={styles.addWeightText}>Add</Text>
    </Pressable>
  );

  return (
    <Animated.View
      style={[styles.setRow, animatedStyle]}
      onLayout={(event) => {
        const { y, width, height } = event.nativeEvent.layout;
        setRowWidth(width);
        onRowLayout(setIndex, { y, width, height });
      }}
    >
      {sweepCount > 0 && setState === 'completed' ? (
        <SetRowSweep key={sweepCount} rowWidth={rowWidth} />
      ) : null}
      {canReorder ? (
        <GestureDetector gesture={panGesture}>
          <View
            style={styles.dragHandle}
            accessible
            accessibilityLabel={`Reorder set ${setNumber}`}
            accessibilityHint="Long press and drag to move this set"
          >
            <Ionicons name="reorder-three" size={24} color={color.gold} />
          </View>
        </GestureDetector>
      ) : (
        <View style={styles.setNumberColumn}>
          <Text
            style={[styles.setNumber, isActive && styles.setNumberActive]}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          >
            {setNumber}
          </Text>
        </View>
      )}

      <View style={[styles.fields, largeText && styles.fieldsStacked]}>
        <View style={largeText ? styles.fieldFullWidth : styles.fieldFlex}>
          {weightField}
        </View>
        <View style={largeText ? styles.fieldFlex : styles.fieldReps}>
          <NumberField
            label={isTime ? 'Time (s)' : 'Reps'}
            accessibilityContext={context}
            value={repsValue}
            onChangeText={(value) => onRepsChange(setIndex, value)}
            placeholder={repsPlaceholder}
            showLabel={largeText}
            state={fieldState}
            editable={!loading}
          />
        </View>
        <View style={largeText ? styles.fieldFlex : styles.fieldRpe}>
          <NumberField
            label="RPE"
            accessibilityContext={context}
            value={rpeValue}
            onChangeText={(value) => onRpeChange(setIndex, value)}
            placeholder="1–10"
            min={1}
            max={10}
            showLabel={largeText}
            hint="Rate of perceived exertion, 1 to 10. Optional."
            state={fieldState}
            editable={!loading}
          />
        </View>
      </View>

      <SetCheckButton
        state={
          setState === 'completed'
            ? 'completed'
            : setState === 'failed'
              ? 'failed'
              : 'pending'
        }
        onPress={() => onToggleSetState(setIndex)}
        disabled={!canLog}
        isNext={isHighlighted}
        busy={loading}
        celebrate={celebrate}
        accessibilityLabel={`${exerciseName} set ${setNumber}`}
        disabledHint={
          isTime ? 'Enter a time to log this set' : 'Enter reps to log this set'
        }
      />
    </Animated.View>
  );
}
