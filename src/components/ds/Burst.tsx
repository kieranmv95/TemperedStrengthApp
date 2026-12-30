import { color, type DurationToken } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import Svg, { Line } from 'react-native-svg';

type BurstProps = {
  /** Diameter of the thing being celebrated; the burst expands beyond it. */
  size: number;
  tint?: string;
  duration?: DurationToken;
};

const RAY_COUNT = 10;
const RAY_WIDTH = 2.5;
const RING_WIDTH = 2;
const RING_END_SCALE = 1.6;
const RAYS_START_SCALE = 0.45;
/** Canvas for the rays, relative to `size`. */
const CANVAS_RATIO = 2;

const RAY_ANGLES = Array.from(
  { length: RAY_COUNT },
  (_, index) => (index / RAY_COUNT) * 2 * Math.PI
);

/**
 * One ring and a set of rays that fly out and fade, once, on mount. Remount it
 * with a new `key` to replay. Only two views move, so it stays cheap in lists.
 * Renders nothing under Reduce Motion.
 */
export function Burst({
  size,
  tint = color.gold,
  duration = 'celebrate',
}: BurstProps) {
  const motionHelpers = useMotion();
  const progress = useSharedValue(0);
  const canvas = size * CANVAS_RATIO;
  const centre = canvas / 2;

  useEffect(() => {
    progress.set(motionHelpers.timing(1, duration));
  }, [progress, duration, motionHelpers]);

  const ringStyle = useAnimatedStyle(() => ({
    opacity: 0.7 * (1 - progress.get()),
    transform: [{ scale: 1 + (RING_END_SCALE - 1) * progress.get() }],
  }));
  const raysStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.get() * progress.get(),
    transform: [
      { scale: RAYS_START_SCALE + (1 - RAYS_START_SCALE) * progress.get() },
    ],
  }));

  if (motionHelpers.reduceMotion) {
    return null;
  }

  return (
    <View
      style={styles.frame}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Animated.View
        style={[
          styles.ring,
          {
            width: size,
            height: size,
            borderRadius: size / 2,
            borderColor: tint,
          },
          ringStyle,
        ]}
      />
      <Animated.View style={[styles.rays, raysStyle]}>
        <Svg width={canvas} height={canvas}>
          {RAY_ANGLES.map((angle) => (
            <Line
              key={angle}
              x1={centre + Math.cos(angle) * centre * 0.72}
              y1={centre + Math.sin(angle) * centre * 0.72}
              x2={centre + Math.cos(angle) * centre * 0.94}
              y2={centre + Math.sin(angle) * centre * 0.94}
              stroke={tint}
              strokeWidth={RAY_WIDTH}
              strokeLinecap="round"
            />
          ))}
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ring: {
    position: 'absolute',
    borderWidth: RING_WIDTH,
  },
  rays: {
    position: 'absolute',
  },
});
