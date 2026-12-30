import {
  AnimatedNumber,
  BottomSheet,
  Button,
  Celebration,
} from '@/src/components/ds';
import { color, radius, space, typography } from '@/src/constants/tokens';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import type { WeightUnit } from '../utils/storage';
import { formatVolumeFromKg } from '../utils/weightUnits';

type SessionSummaryModalProps = {
  visible: boolean;
  /** Milliseconds, or null when the session has no recorded start. */
  duration: number | null;
  totalVolume: number;
  setsCompleted: number;
  showStrengthStats?: boolean;
  weightUnit: WeightUnit;
  onDismiss: () => void;
};

const formatDuration = (totalSeconds: number): string => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  if (hours > 0) {
    return `${hours}h ${minutes}m ${seconds}s`;
  }
  if (minutes > 0) {
    return `${minutes}m ${seconds}s`;
  }
  return `${seconds}s`;
};

type StatProps = {
  label: string;
  value: number;
  format: (value: number) => string;
};

function Stat({ label, value, format }: StatProps) {
  return (
    <View
      style={styles.stat}
      accessible
      accessibilityLabel={`${label}, ${format(value)}`}
    >
      <AnimatedNumber
        value={value}
        format={format}
        style={styles.statValue}
        animateOnMount
      />
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export const SessionSummaryModal: React.FC<SessionSummaryModalProps> = ({
  visible,
  duration,
  totalVolume,
  setsCompleted,
  showStrengthStats = true,
  weightUnit,
  onDismiss,
}) => {
  const showSets = showStrengthStats && setsCompleted > 0;
  const showVolume = showSets && totalVolume > 0;

  return (
    <BottomSheet
      visible={visible}
      onClose={onDismiss}
      title="Session complete"
      footer={<Button label="Done" size="large" onPress={onDismiss} />}
    >
      <View style={styles.hero}>
        <Celebration icon="trophy" />
        <Text style={styles.subtitle}>
          {duration !== null || showSets
            ? 'Great work. Here’s your summary.'
            : 'Great work.'}
        </Text>
      </View>

      <View style={styles.stats}>
        {duration !== null ? (
          <Stat
            label="Duration"
            value={Math.floor(duration / 1000)}
            format={formatDuration}
          />
        ) : null}
        {showVolume ? (
          <Stat
            label="Total volume"
            value={totalVolume}
            format={(value) => formatVolumeFromKg(value, weightUnit)}
          />
        ) : null}
        {showSets ? (
          <Stat label="Sets completed" value={setsCompleted} format={String} />
        ) : null}
      </View>
    </BottomSheet>
  );
};

const styles = StyleSheet.create({
  hero: {
    alignItems: 'center',
    gap: space.md,
    paddingVertical: space.lg,
  },
  subtitle: {
    ...typography.callout,
    color: color.textSecondary,
    textAlign: 'center',
  },
  stats: {
    gap: space.xs,
  },
  stat: {
    backgroundColor: color.surface2,
    borderRadius: radius.md,
    padding: space.md,
    gap: space.xxs,
  },
  statValue: {
    ...typography.numericLarge,
    color: color.gold,
  },
  statLabel: {
    ...typography.caption,
    color: color.textSecondary,
  },
});
