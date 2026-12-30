import { motion } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import React, { useLayoutEffect, useRef } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

type ScreenTransitionProps = {
  /**
   * Position among sibling screens, e.g. the program day. Moving to a higher
   * one slides in from the right, to a lower one from the left.
   */
  order: number;
  children: React.ReactNode;
};

/**
 * Slides and fades its content in when `order` changes. The new content is
 * interactive straight away. Under Reduce Motion it only fades.
 */
export function ScreenTransition({ order, children }: ScreenTransitionProps) {
  const motionHelpers = useMotion();
  const previousOrder = useRef(order);
  const opacity = useSharedValue(1);
  const offset = useSharedValue(0);

  // Before paint, so the new content is never seen in place first.
  useLayoutEffect(() => {
    if (previousOrder.current === order) {
      return;
    }
    const direction = order > previousOrder.current ? 1 : -1;
    previousOrder.current = order;
    opacity.set(0);
    opacity.set(motionHelpers.fade(1, 'base'));
    if (!motionHelpers.reduceMotion) {
      offset.set(direction * motion.screenOffset);
      offset.set(motionHelpers.timing(0, 'base'));
    }
  }, [order, opacity, offset, motionHelpers]);

  const contentStyle = useAnimatedStyle(() => ({
    opacity: opacity.get(),
    transform: [{ translateX: offset.get() }],
  }));

  return (
    <Animated.View style={[styles.content, contentStyle]}>
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  content: {
    flex: 1,
  },
});
