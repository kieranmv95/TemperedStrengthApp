import { color } from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useState } from 'react';
import type { LayoutChangeEvent } from 'react-native';
import { Pressable, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {
  STATUS_ICON_SIZE,
  daySelectorStyles as styles,
} from './daySelectorStyles';

export type DotKind = 'completed' | 'skipped' | 'workout' | 'none';

type DaySelectorDayChipProps = {
  /** Short date, e.g. "Fri 16th". Replaced by "Today" on the current day. */
  label: string;
  /** Spoken date, e.g. "Monday 6th". */
  accessibleDate: string;
  isSelected: boolean;
  isToday: boolean;
  dotKind: DotKind;
  onPress: () => void;
  onLayout?: (event: LayoutChangeEvent) => void;
};

const STATUS_DESCRIPTION: Record<DotKind, string> = {
  completed: ', completed',
  skipped: ', skipped',
  workout: ', session scheduled',
  none: ', rest day',
};

/** Check that springs in when a day is completed while on screen. */
function NewlyCompletedMark() {
  const motionHelpers = useMotion();
  const scale = useSharedValue(motionHelpers.reduceMotion ? 1 : 0);

  useEffect(() => {
    scale.set(motionHelpers.spring(1, 'bouncy'));
  }, [scale, motionHelpers]);

  const markStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  return (
    <Animated.View style={markStyle}>
      <Ionicons
        name="checkmark"
        size={STATUS_ICON_SIZE}
        color={color.success}
      />
    </Animated.View>
  );
}

function StatusMark({ dotKind }: { dotKind: DotKind }) {
  const [initialDotKind] = useState(dotKind);

  if (dotKind === 'completed') {
    if (initialDotKind !== 'completed') {
      return <NewlyCompletedMark />;
    }
    return (
      <Ionicons
        name="checkmark"
        size={STATUS_ICON_SIZE}
        color={color.success}
      />
    );
  }
  if (dotKind === 'skipped') {
    return (
      <Ionicons name="close" size={STATUS_ICON_SIZE} color={color.danger} />
    );
  }
  if (dotKind === 'workout') {
    return <View style={styles.scheduledDot} />;
  }
  return null;
}

export function DaySelectorDayChip({
  label,
  accessibleDate,
  isSelected,
  isToday,
  dotKind,
  onPress,
  onLayout,
}: DaySelectorDayChipProps) {
  return (
    <Pressable
      style={styles.dayItem}
      onPress={onPress}
      onLayout={onLayout}
      accessibilityRole="button"
      accessibilityLabel={`${accessibleDate}${isToday ? ', today' : ''}${
        STATUS_DESCRIPTION[dotKind]
      }`}
      accessibilityState={{ selected: isSelected }}
    >
      <Text
        style={[
          styles.label,
          isToday && styles.labelToday,
          isSelected && !isToday && styles.labelSelected,
        ]}
        numberOfLines={1}
      >
        {isToday ? 'Today' : label}
      </Text>
      <StatusMark dotKind={dotKind} />
    </Pressable>
  );
}
