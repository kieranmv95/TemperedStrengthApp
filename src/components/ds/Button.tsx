import {
  color,
  glow,
  gradient,
  MIN_TARGET_SIZE,
  motion,
  radius,
  space,
  typography,
} from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import { haptics } from '@/src/utils/haptics';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { Burst } from './Burst';

export type ButtonVariant =
  | 'primary'
  | 'secondary'
  | 'quiet'
  /** Outlined states of a toggle, e.g. "Completed" and "Skipped". */
  | 'success'
  | 'danger';

export type ButtonStatus = 'idle' | 'loading' | 'success';

type ButtonProps = {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  /**
   * `loading` shows a spinner and ignores presses. Changing to `success` pops
   * in a check with a small burst.
   */
  status?: ButtonStatus;
  icon?: keyof typeof Ionicons.glyphMap;
  size?: 'regular' | 'large';
  disabled?: boolean;
  /** Set for toggles, so the state is announced. */
  selected?: boolean;
  /** Turn off when the action gives its own, stronger haptic. */
  haptic?: boolean;
  /** Defaults to the visible label. */
  accessibilityLabel?: string;
  accessibilityHint?: string;
  style?: StyleProp<ViewStyle>;
};

const LARGE_HEIGHT = 54;
const ICON_SIZE = 18;

const FOREGROUNDS: Record<ButtonVariant, string> = {
  primary: color.onGold,
  secondary: color.textPrimary,
  quiet: color.textSecondary,
  success: color.success,
  danger: color.danger,
};

/**
 * Pill button that presses in and springs back. The action fires on release as
 * usual; the animation never delays it.
 */
export function Button({
  label,
  onPress,
  variant = 'primary',
  status = 'idle',
  icon,
  size = 'regular',
  disabled = false,
  selected,
  haptic = true,
  accessibilityLabel,
  accessibilityHint,
  style,
}: ButtonProps) {
  const motionHelpers = useMotion();
  const scale = useSharedValue(1);
  const pressed = useSharedValue(0);
  const iconScale = useSharedValue(1);
  const isPrimary = variant === 'primary';
  const isLoading = status === 'loading';
  const isInactive = disabled || isLoading;
  const foreground =
    disabled && !isLoading ? color.textDisabled : FOREGROUNDS[variant];
  const shownIcon = status === 'success' ? 'checkmark-circle' : icon;
  const previousIcon = useRef(shownIcon);
  const [previousStatus, setPreviousStatus] = useState(status);
  const [showBurst, setShowBurst] = useState(false);

  if (status !== previousStatus) {
    setPreviousStatus(status);
    setShowBurst(status === 'success');
  }

  useEffect(() => {
    if (shownIcon && previousIcon.current !== shownIcon) {
      iconScale.set(0);
      iconScale.set(motionHelpers.spring(1, 'bouncy'));
    }
    previousIcon.current = shownIcon;
  }, [shownIcon, iconScale, motionHelpers]);

  const surfaceStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));
  const pressedStyle = useAnimatedStyle(() => ({ opacity: pressed.get() }));
  const iconStyle = useAnimatedStyle(() => ({
    transform: [{ scale: iconScale.get() }],
  }));

  const handlePressIn = () => {
    pressed.set(motionHelpers.fade(1, 'instant'));
    if (!motionHelpers.reduceMotion) {
      scale.set(motionHelpers.spring(motion.buttonPressScale, 'snappy'));
    }
  };

  const handlePressOut = () => {
    pressed.set(motionHelpers.fade(0, 'fast'));
    if (!motionHelpers.reduceMotion) {
      scale.set(motionHelpers.spring(1, 'bouncy'));
    }
  };

  const handlePress = () => {
    if (haptic) {
      haptics.press();
    }
    onPress();
  };

  return (
    <Pressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={isInactive}
      style={style}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? label}
      accessibilityHint={accessibilityHint}
      accessibilityState={{ disabled: isInactive, busy: isLoading, selected }}
    >
      <Animated.View
        style={[
          styles.surface,
          size === 'large' && styles.large,
          styles[variant],
          isPrimary && !disabled && glow.gold,
          disabled && styles.disabled,
          surfaceStyle,
        ]}
      >
        <Animated.View
          style={[
            styles.pressedLayer,
            isPrimary ? styles.pressedPrimary : styles.pressedDefault,
            pressedStyle,
          ]}
        />
        {isLoading ? (
          <ActivityIndicator size="small" color={foreground} />
        ) : shownIcon ? (
          <Animated.View style={iconStyle}>
            {showBurst ? (
              <Burst size={ICON_SIZE} tint={foreground} duration="slow" />
            ) : null}
            <Ionicons name={shownIcon} size={ICON_SIZE} color={foreground} />
          </Animated.View>
        ) : null}
        <View style={styles.labelFrame}>
          <Text style={[styles.label, { color: foreground }]}>{label}</Text>
        </View>
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  surface: {
    minHeight: MIN_TARGET_SIZE,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xs,
    paddingHorizontal: space.md,
    borderRadius: radius.pill,
  },
  large: {
    minHeight: LARGE_HEIGHT,
  },
  primary: {
    backgroundColor: color.gold,
    backgroundImage: gradient.goldFill,
  },
  secondary: {
    borderWidth: 1,
    borderColor: color.borderStrong,
    backgroundColor: color.surface2,
  },
  quiet: {},
  success: {
    borderWidth: 1,
    borderColor: color.success,
    backgroundColor: color.surface2,
  },
  danger: {
    borderWidth: 1,
    borderColor: color.danger,
    backgroundColor: color.surface2,
  },
  disabled: {
    backgroundColor: color.surface3,
    backgroundImage: 'none',
    borderWidth: 0,
  },
  pressedLayer: {
    ...StyleSheet.absoluteFill,
    borderRadius: radius.pill,
    pointerEvents: 'none',
  },
  pressedPrimary: {
    backgroundColor: color.goldStrong,
  },
  pressedDefault: {
    backgroundColor: color.surface3,
  },
  labelFrame: {
    flexShrink: 1,
  },
  label: {
    ...typography.calloutStrong,
    textAlign: 'center',
  },
});
