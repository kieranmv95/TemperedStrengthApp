import { AnimatedNumber, Button, Celebration } from '@/src/components/ds';
import {
  color,
  elevation,
  gradient,
  motion,
  radius,
  space,
  typography,
} from '@/src/constants/tokens';
import { useMotion } from '@/src/hooks/useMotion';
import type { RepMax } from '@/src/types/personalBests';
import { formatRepMaxLabel } from '@/src/utils/personalBests';
import React, { useEffect, useState } from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';

export type PBDetectedModalProps = {
  visible: boolean;
  exerciseName: string;
  primaryTier: RepMax;
  weightText: string;
  newRecords: RepMax[];
  onDismiss: () => void;
  /** Closes the dialog once saved; it stays open to retry if saving fails. */
  onUpdate: () => void | Promise<void>;
};

type PBCardProps = Omit<PBDetectedModalProps, 'visible'>;

function PBCard({
  exerciseName,
  primaryTier,
  weightText,
  newRecords,
  onDismiss,
  onUpdate,
}: PBCardProps) {
  const motionHelpers = useMotion();
  const [saving, setSaving] = useState(false);
  const scale = useSharedValue<number>(
    motionHelpers.reduceMotion ? 1 : motion.dialogStartScale
  );
  const primaryLabel = formatRepMaxLabel(primaryTier);
  const cascadeTiers = newRecords.filter((t) => t !== primaryTier);

  useEffect(() => {
    scale.set(motionHelpers.spring(1, 'bouncy'));
  }, [scale, motionHelpers]);

  const cardStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.get() }],
  }));

  const handleUpdate = async () => {
    setSaving(true);
    await onUpdate();
    setSaving(false);
  };

  return (
    <Animated.View
      style={[styles.card, elevation.overlay, cardStyle]}
      accessibilityViewIsModal
      onAccessibilityEscape={onDismiss}
    >
      <View style={styles.hero}>
        <Celebration icon="trophy" />
        <Text style={styles.title} accessibilityRole="header">
          New personal best
        </Text>
        <AnimatedNumber
          value={0}
          format={() => weightText}
          style={styles.weight}
          animateOnMount
        />
      </View>
      <Text style={styles.body}>
        Update your {primaryLabel} for {exerciseName} to {weightText}?
      </Text>
      {cascadeTiers.length > 0 ? (
        <Text style={styles.body}>
          This also beats your {cascadeTiers.map(formatRepMaxLabel).join(', ')}.
        </Text>
      ) : null}
      <View style={styles.actions}>
        <Button
          label="Dismiss"
          variant="secondary"
          onPress={onDismiss}
          accessibilityLabel="Dismiss, keep current personal best"
          style={styles.action}
        />
        <Button
          label="Update"
          status={saving ? 'loading' : 'idle'}
          onPress={() => void handleUpdate()}
          accessibilityLabel={`Update ${primaryLabel} to ${weightText}`}
          style={styles.action}
        />
      </View>
    </Animated.View>
  );
}

/** Celebrates a new personal best and offers to save it to the user's records. */
export function PBDetectedModal({
  visible,
  onDismiss,
  ...cardProps
}: PBDetectedModalProps) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onDismiss}
    >
      <View style={styles.overlay}>
        <PBCard {...cardProps} onDismiss={onDismiss} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: color.scrim,
    justifyContent: 'center',
    paddingHorizontal: space.md,
  },
  card: {
    backgroundColor: color.surface2,
    backgroundImage: gradient.goldGlow,
    borderRadius: radius.lg,
    padding: space.xl,
    gap: space.sm,
  },
  hero: {
    alignItems: 'center',
    gap: space.sm,
    paddingTop: space.md,
  },
  title: {
    ...typography.title2,
    color: color.textPrimary,
    textAlign: 'center',
    marginTop: space.xs,
  },
  weight: {
    ...typography.numericLarge,
    color: color.gold,
  },
  body: {
    ...typography.callout,
    color: color.textSecondary,
    textAlign: 'center',
  },
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
    marginTop: space.sm,
  },
  action: {
    flexGrow: 1,
    flexBasis: 120,
  },
});
