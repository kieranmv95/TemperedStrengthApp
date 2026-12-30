import { useMotion } from '@/src/hooks/useMotion';
import React, { useEffect } from 'react';
import { AppState, StyleSheet } from 'react-native';
import Animated, {
  useAnimatedProps,
  useSharedValue,
} from 'react-native-reanimated';
import Svg, { Circle } from 'react-native-svg';

const AnimatedCircle = Animated.createAnimatedComponent(Circle);

const SECOND_MS = 1000;

type CountdownRingProps = {
  durationMs: number;
  /** Epoch ms when the clock last started or resumed; null while stopped. */
  startedAt: number | null;
  /** Time already run before `startedAt`, e.g. before a pause. */
  elapsedBeforeMs: number;
  size: number;
  strokeWidth: number;
  tint: string;
  trackColor: string;
};

/**
 * Ring that drains smoothly over real time. It animates on the UI thread from
 * a single start, so it needs no re-render per second. Decorative: pair it
 * with a readable time.
 */
export function CountdownRing({
  durationMs,
  startedAt,
  elapsedBeforeMs,
  size,
  strokeWidth,
  tint,
  trackColor,
}: CountdownRingProps) {
  const motionHelpers = useMotion();
  const remaining = useSharedValue(1);
  const r = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * r;

  useEffect(() => {
    const sync = () => {
      const elapsedMs =
        elapsedBeforeMs +
        (startedAt === null ? 0 : Math.max(0, Date.now() - startedAt));
      const remainingMs = Math.max(0, durationMs - elapsedMs);
      remaining.set(durationMs > 0 ? remainingMs / durationMs : 0);
      if (startedAt !== null && !motionHelpers.reduceMotion) {
        remaining.set(motionHelpers.countdown(0, remainingMs));
      }
    };
    sync();

    // The animation clock stops while the device sleeps; realign on return.
    const subscription = AppState.addEventListener('change', (state) => {
      if (state === 'active') {
        sync();
      }
    });
    const stepId =
      startedAt !== null && motionHelpers.reduceMotion
        ? setInterval(sync, SECOND_MS)
        : null;
    return () => {
      subscription.remove();
      if (stepId !== null) {
        clearInterval(stepId);
      }
    };
  }, [durationMs, startedAt, elapsedBeforeMs, remaining, motionHelpers]);

  const arcProps = useAnimatedProps(() => ({
    strokeDashoffset: circumference * (1 - remaining.get()),
  }));

  return (
    <Svg width={size} height={size} style={styles.svg} pointerEvents="none">
      <Circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={trackColor}
        strokeWidth={strokeWidth}
        fill="none"
      />
      <AnimatedCircle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke={tint}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={`${circumference} ${circumference}`}
        fill="none"
        animatedProps={arcProps}
      />
    </Svg>
  );
}

const styles = StyleSheet.create({
  svg: {
    ...StyleSheet.absoluteFill,
    transform: [{ rotate: '-90deg' }],
  },
});
