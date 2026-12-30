import { gradient } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { exerciseCardStyles as styles } from './exerciseCardStyles';

type SetRowSweepProps = {
  rowWidth: number;
};

/** Band of gold light that crosses a set row once, on mount, when it is logged. */
export function SetRowSweep({ rowWidth }: SetRowSweepProps) {
  const motionHelpers = useMotion();
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.set(motionHelpers.timing(1, 'slow'));
  }, [progress, motionHelpers]);

  const sweepStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: (2 * progress.get() - 1) * rowWidth }],
  }));

  if (motionHelpers.reduceMotion) {
    return null;
  }

  return (
    <View style={styles.sweepClip}>
      <Animated.View style={[sweepStyles.band, sweepStyle]} />
    </View>
  );
}

const sweepStyles = StyleSheet.create({
  band: {
    ...StyleSheet.absoluteFill,
    backgroundImage: gradient.goldSweep,
  },
});
