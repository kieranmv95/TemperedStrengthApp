import { glow } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import React, { useEffect, useRef } from 'react';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { exerciseCardStyles as styles } from './exerciseCardStyles';

export type SetRowLayout = { y: number; width: number; height: number };

type NextSetHighlightProps = {
  /** Layout of the row to highlight, or null to hide. */
  target: SetRowLayout | null;
};

/** Glowing frame behind the next set to log. Glides down as sets are logged. */
export function NextSetHighlight({ target }: NextSetHighlightProps) {
  const motionHelpers = useMotion();
  const wasShown = useRef(false);
  const opacity = useSharedValue(0);
  const y = useSharedValue(0);
  const height = useSharedValue(0);
  const targetY = target?.y ?? null;
  const targetHeight = target?.height ?? null;

  useEffect(() => {
    if (targetY === null || targetHeight === null) {
      wasShown.current = false;
      opacity.set(motionHelpers.fade(0, 'fast'));
      return;
    }
    // Glide between rows, but appear in place the first time.
    y.set(wasShown.current ? motionHelpers.spring(targetY, 'gentle') : targetY);
    height.set(targetHeight);
    wasShown.current = true;
    opacity.set(motionHelpers.fade(1, 'base'));
  }, [targetY, targetHeight, opacity, y, height, motionHelpers]);

  const highlightStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    height: height.get(),
    transform: [{ translateY: y.get() }],
  }));

  return (
    <Animated.View
      style={[styles.nextSetHighlight, glow.gold, highlightStyle]}
    />
  );
}
