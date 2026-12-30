import { Burst } from '@/src/components/ds';
import { color } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

type ExerciseCompleteMarkProps = {
  /** False when the exercise was already complete as the card loaded. */
  celebrate: boolean;
};

const MARK_SIZE = 24;

/** Green check shown beside "Sets" once every set is logged. */
export function ExerciseCompleteMark({ celebrate }: ExerciseCompleteMarkProps) {
  const motionHelpers = useMotion();
  const scale = useSharedValue(
    celebrate && !motionHelpers.reduceMotion ? 0 : 1
  );

  useEffect(() => {
    scale.set(motionHelpers.spring(1, 'bouncy'));
  }, [scale, motionHelpers]);

  const markStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  return (
    <Animated.View
      style={[styles.mark, markStyle]}
      accessible
      accessibilityRole="image"
      accessibilityLabel="All sets logged"
    >
      {celebrate ? (
        <Burst size={MARK_SIZE} tint={color.success} duration="slow" />
      ) : null}
      <Ionicons
        name="checkmark-circle"
        size={MARK_SIZE}
        color={color.success}
      />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  mark: {
    width: MARK_SIZE,
    height: MARK_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
