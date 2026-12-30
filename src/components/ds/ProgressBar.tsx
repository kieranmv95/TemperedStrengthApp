import { color, radius } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import React, { useEffect, useState } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

export type ProgressBarTone = 'gold' | 'success';

type ProgressBarProps = {
  /** 0 to 1. Values outside the range are clamped. */
  progress: number;
  /** What is being measured, e.g. "Program progress". */
  accessibilityLabel: string;
  /** Spoken value, e.g. "6 of 16 sessions complete". */
  accessibilityValueText: string;
  tone?: ProgressBarTone;
};

const BAR_HEIGHT = 6;

const TONE_COLORS: Record<ProgressBarTone, string> = {
  gold: color.gold,
  success: color.success,
};

function clamp01(value: number): number {
  return Math.min(1, Math.max(0, value));
}

/** Fill slides from its previous value (0 on mount) to the new one, using a transform only. */
export function ProgressBar({
  progress,
  accessibilityLabel,
  accessibilityValueText,
  tone = 'gold',
}: ProgressBarProps) {
  const motionHelpers = useMotion();
  const [trackWidth, setTrackWidth] = useState(0);
  const fill = useSharedValue(0);
  const target = clamp01(progress);

  useEffect(() => {
    fill.set(motionHelpers.timing(target, 'slow'));
  }, [target, fill, motionHelpers]);

  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: (fill.get() - 1) * trackWidth }],
  }));

  return (
    <View
      style={styles.track}
      onLayout={(event) => setTrackWidth(event.nativeEvent.layout.width)}
      accessible
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      accessibilityValue={{
        min: 0,
        max: 100,
        now: Math.round(target * 100),
        text: accessibilityValueText,
      }}
    >
      {trackWidth > 0 ? (
        <Animated.View
          style={[
            styles.fill,
            { backgroundColor: TONE_COLORS[tone] },
            fillStyle,
          ]}
        />
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    height: BAR_HEIGHT,
    borderRadius: radius.pill,
    backgroundColor: color.surface3,
    overflow: 'hidden',
  },
  fill: {
    height: '100%',
    borderRadius: radius.pill,
  },
});
