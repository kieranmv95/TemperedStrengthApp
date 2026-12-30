import { color, MIN_TARGET_SIZE, motion } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import { haptics } from '@/src/utils/haptics';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedProps,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { Burst } from './Burst';

const AnimatedPath = Animated.createAnimatedComponent(Path);

export type SetCheckState = 'pending' | 'completed' | 'failed';

type SetCheckButtonProps = {
  state: SetCheckState;
  onPress: () => void;
  /** e.g. "Set 2". The state is appended: "Set 2, completed". */
  accessibilityLabel: string;
  disabled?: boolean;
  /** Spoken when disabled, e.g. "Enter reps to log this set". */
  disabledHint?: string;
  /** Outlines the check in gold: this is the next set to log. */
  isNext?: boolean;
  /** Ignores presses while a save is in flight, without looking disabled. */
  busy?: boolean;
  /**
   * Pass false when a completion comes from loaded or reordered data rather
   * than a tap: the check fills without a burst or haptic.
   */
  celebrate?: boolean;
};

const SIZE = MIN_TARGET_SIZE;
const CIRCLE_SIZE = 36;
const CHECK_PATH = 'M11 18.5 L16 23.5 L25 13.5';
const CHECK_LENGTH = 22;

const STATE_SUFFIX: Record<SetCheckState, string> = {
  pending: 'not logged',
  completed: 'completed',
  failed: 'failed',
};

/**
 * Logs a set. Completing fills the circle gold, draws the check, throws a small
 * burst and gives a success haptic; only on the change to completed, not when
 * already logged.
 */
export function SetCheckButton({
  state,
  onPress,
  accessibilityLabel,
  disabled = false,
  disabledHint,
  isNext = false,
  busy = false,
  celebrate = true,
}: SetCheckButtonProps) {
  const motionHelpers = useMotion();
  const isCompleted = state === 'completed';
  const fill = useSharedValue(isCompleted ? 1 : 0);
  const draw = useSharedValue(isCompleted ? 1 : 0);
  const pressScale = useSharedValue(1);
  const previousState = useRef(state);
  const [burstState, setBurstState] = useState(state);
  const [burstCount, setBurstCount] = useState(0);

  // Count completions during render, so the burst mounts with the filled check.
  if (state !== burstState) {
    setBurstState(state);
    if (state === 'completed' && celebrate) {
      setBurstCount((count) => count + 1);
    }
  }

  useEffect(() => {
    const becameCompleted =
      state === 'completed' && previousState.current !== 'completed';
    previousState.current = state;

    fill.set(
      state === 'completed'
        ? motionHelpers.spring(1, 'bouncy')
        : motionHelpers.timing(0, 'fast')
    );
    draw.set(motionHelpers.timing(state === 'completed' ? 1 : 0, 'base'));
    if (becameCompleted && celebrate) {
      haptics.success();
    }
  }, [state, celebrate, fill, draw, motionHelpers]);

  const fillStyle = useAnimatedStyle(() => ({
    opacity: fill.get(),
    transform: [{ scale: 0.6 + 0.4 * fill.get() }],
  }));

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: pressScale.get() }],
  }));

  const checkProps = useAnimatedProps(() => ({
    strokeDashoffset: CHECK_LENGTH * (1 - draw.get()),
  }));

  const handlePressIn = () => {
    if (!motionHelpers.reduceMotion) {
      pressScale.set(motionHelpers.spring(motion.iconPressScale, 'snappy'));
    }
  };

  const handlePressOut = () => {
    if (!motionHelpers.reduceMotion) {
      pressScale.set(motionHelpers.spring(1, 'bouncy'));
    }
  };

  return (
    <Pressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled || busy}
      style={styles.target}
      accessibilityRole="checkbox"
      accessibilityLabel={`${accessibilityLabel}, ${STATE_SUFFIX[state]}`}
      accessibilityHint={disabled ? disabledHint : undefined}
      accessibilityState={{ checked: isCompleted, disabled }}
    >
      <Animated.View style={[styles.circle, pressStyle]}>
        {burstCount > 0 && isCompleted ? (
          <Burst key={burstCount} size={CIRCLE_SIZE} duration="slow" />
        ) : null}
        <View
          style={[
            styles.ring,
            isNext && styles.ringNext,
            state === 'failed' && styles.ringFailed,
            disabled && styles.ringDisabled,
          ]}
        />
        <Animated.View style={[styles.fill, fillStyle]} />
        {state === 'failed' ? (
          <Ionicons name="close" size={20} color={color.danger} />
        ) : (
          <Svg
            width={CIRCLE_SIZE}
            height={CIRCLE_SIZE}
            style={StyleSheet.absoluteFill}
          >
            <AnimatedPath
              d={CHECK_PATH}
              stroke={color.onGold}
              strokeWidth={3}
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              strokeDasharray={CHECK_LENGTH}
              animatedProps={checkProps}
            />
          </Svg>
        )}
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: {
    width: SIZE,
    height: SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  circle: {
    width: CIRCLE_SIZE,
    height: CIRCLE_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    ...StyleSheet.absoluteFill,
    borderRadius: CIRCLE_SIZE / 2,
    borderWidth: 2,
    borderColor: color.borderStrong,
  },
  ringNext: {
    borderColor: color.gold,
  },
  ringFailed: {
    borderColor: color.danger,
  },
  ringDisabled: {
    borderColor: color.surface3,
  },
  fill: {
    ...StyleSheet.absoluteFill,
    borderRadius: CIRCLE_SIZE / 2,
    backgroundColor: color.gold,
  },
});
