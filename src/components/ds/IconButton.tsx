import { color, MIN_TARGET_SIZE, motion, radius } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import { haptics } from '@/src/utils/haptics';
import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  interpolateColor,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

type IconButtonProps = {
  icon: keyof typeof Ionicons.glyphMap;
  onPress: () => void;
  accessibilityLabel: string;
  iconColor?: string;
  disabled?: boolean;
  /** Set for toggles: tints the button and announces the state. */
  selected?: boolean;
};

const ICON_SIZE = 22;

/** Round icon-only button that presses in and springs back. */
export function IconButton({
  icon,
  onPress,
  accessibilityLabel,
  iconColor = color.textPrimary,
  disabled = false,
  selected,
}: IconButtonProps) {
  const motionHelpers = useMotion();
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);
  const restColor = selected ? color.goldTint : color.surface2;
  const pressedColor = selected ? color.goldTintStrong : color.surface3;

  const surfaceStyle = useAnimatedStyle(() => ({
    backgroundColor: interpolateColor(
      pressed.get(),
      [0, 1],
      [restColor, pressedColor]
    ),
    transform: [{ scale: scale.get() }],
  }));

  const handlePressIn = () => {
    pressed.set(motionHelpers.fade(1, 'instant'));
    if (!motionHelpers.reduceMotion) {
      scale.set(motionHelpers.spring(motion.iconPressScale, 'snappy'));
    }
  };

  const handlePressOut = () => {
    pressed.set(motionHelpers.fade(0, 'fast'));
    if (!motionHelpers.reduceMotion) {
      scale.set(motionHelpers.spring(1, 'bouncy'));
    }
  };

  const handlePress = () => {
    haptics.selection();
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      accessibilityState={{ disabled, selected }}
    >
      <Animated.View style={[styles.surface, surfaceStyle]}>
        <Ionicons
          name={icon}
          size={ICON_SIZE}
          color={disabled ? color.textDisabled : iconColor}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  surface: {
    width: MIN_TARGET_SIZE,
    height: MIN_TARGET_SIZE,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
