import { color, glow, gradient } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  type SharedValue,
} from 'react-native-reanimated';
import { Burst } from './Burst';

type CelebrationProps = {
  icon: keyof typeof Ionicons.glyphMap;
  /** Badge diameter. The icon and sparks scale with it. */
  size?: number;
};

const DEFAULT_SIZE = 72;
const ICON_RATIO = 32 / DEFAULT_SIZE;
const BADGE_START_SCALE = 0.3;
const BADGE_START_TILT_DEG = -20;
const GRAVITY = 56;

type Spark = {
  angleDeg: number;
  distance: number;
  size: number;
  tint: string;
};

const SPARK_TINTS = [color.gold, color.goldStrong, color.textPrimary] as const;

/** Fixed spread rather than random, so every celebration looks deliberate. */
const SPARKS: Spark[] = Array.from({ length: 14 }, (_, index) => ({
  angleDeg: index * (360 / 14) + (index % 3) * 7,
  distance: 74 + ((index * 23) % 48),
  size: 5 + (index % 3) * 2,
  tint: SPARK_TINTS[index % SPARK_TINTS.length],
}));

type SparkViewProps = {
  spark: Spark;
  progress: SharedValue<number>;
  scale: number;
};

function SparkView({ spark, progress, scale }: SparkViewProps) {
  const angle = (spark.angleDeg * Math.PI) / 180;
  const x = Math.cos(angle) * spark.distance * scale;
  const y = Math.sin(angle) * spark.distance * scale;
  const fall = GRAVITY * scale;
  const size = spark.size * scale;

  const sparkStyle = useAnimatedStyle(() => {
    const p = progress.get();
    return {
      opacity: 1 - p * p * p,
      transform: [
        { translateX: x * p },
        { translateY: y * p + fall * p * p },
        { scale: 1 - 0.6 * p },
      ],
    };
  });

  return (
    <Animated.View
      style={[
        styles.spark,
        {
          width: size,
          height: size,
          borderRadius: size / 2,
          backgroundColor: spark.tint,
        },
        sparkStyle,
      ]}
    />
  );
}

/**
 * Glowing badge that pops in with a burst and falling sparks, once, on mount.
 * For rare achievements only (personal bests, finished sessions). Under Reduce
 * Motion the badge simply appears.
 */
export function Celebration({ icon, size = DEFAULT_SIZE }: CelebrationProps) {
  const motionHelpers = useMotion();
  const pop = useSharedValue(motionHelpers.reduceMotion ? 1 : 0);
  const sparkProgress = useSharedValue(0);

  useEffect(() => {
    pop.set(motionHelpers.spring(1, 'bouncy'));
    sparkProgress.set(motionHelpers.timing(1, 'celebrate'));
  }, [pop, sparkProgress, motionHelpers]);

  const badgeStyle = useAnimatedStyle(() => ({
    transform: [
      { scale: BADGE_START_SCALE + (1 - BADGE_START_SCALE) * pop.get() },
      { rotate: `${BADGE_START_TILT_DEG * (1 - pop.get())}deg` },
    ],
  }));

  return (
    <View
      style={[styles.frame, { width: size, height: size }]}
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
    >
      <Burst size={size} />
      {motionHelpers.reduceMotion
        ? null
        : SPARKS.map((spark) => (
            <SparkView
              key={spark.angleDeg}
              spark={spark}
              progress={sparkProgress}
              scale={size / DEFAULT_SIZE}
            />
          ))}
      <Animated.View
        style={[
          styles.badge,
          { borderRadius: size / 2 },
          glow.goldStrong,
          badgeStyle,
        ]}
      >
        <Ionicons name={icon} size={size * ICON_RATIO} color={color.onGold} />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    width: '100%',
    height: '100%',
    backgroundColor: color.gold,
    backgroundImage: gradient.goldFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  spark: {
    position: 'absolute',
  },
});
