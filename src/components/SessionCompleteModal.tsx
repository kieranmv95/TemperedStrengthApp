import { Button, Celebration, EnterOnMount } from '@/src/components/ds';
import { color, gradient, space, typography } from '@/src/constants/tokens';
import React from 'react';
import { Modal, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type SessionCompleteModalProps = {
  visible: boolean;
  onDismiss: () => void;
};

const BADGE_SIZE = 128;

/**
 * Full-screen celebration for a finished session. Deliberately shows no weight,
 * sets, reps or duration: finishing is the achievement, however it went.
 */
export function SessionCompleteModal({
  visible,
  onDismiss,
}: SessionCompleteModalProps) {
  const insets = useSafeAreaInsets();

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
      onRequestClose={onDismiss}
    >
      <View
        style={[
          styles.screen,
          {
            paddingTop: insets.top + space.lg,
            paddingBottom: insets.bottom + space.lg,
          },
        ]}
        accessibilityViewIsModal
        onAccessibilityEscape={onDismiss}
      >
        <View style={styles.hero}>
          <Celebration icon="trophy" size={BADGE_SIZE} />
          <EnterOnMount index={2} style={styles.message}>
            <Text style={styles.title} accessibilityRole="header">
              Good job
            </Text>
            <Text style={styles.subtitle}>Session complete</Text>
          </EnterOnMount>
        </View>
        <Button label="Done" size="large" onPress={onDismiss} />
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: color.bg,
    backgroundImage: gradient.goldGlow,
    paddingHorizontal: space.md,
  },
  hero: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: space.xxl,
  },
  message: {
    alignItems: 'center',
    gap: space.xs,
  },
  title: {
    ...typography.display,
    color: color.gold,
    textAlign: 'center',
  },
  subtitle: {
    ...typography.title2,
    color: color.textPrimary,
    textAlign: 'center',
  },
});
