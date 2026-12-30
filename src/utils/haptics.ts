import * as Haptics from 'expo-haptics';

/**
 * Haptics by meaning, so the same moment always feels the same. They are
 * supplementary: every one accompanies a visible change.
 */
export const haptics = {
  /** A button was pressed. */
  press: () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
  },
  /** A value or choice changed. */
  selection: () => {
    void Haptics.selectionAsync();
  },
  /** Something was logged or completed. */
  success: () => {
    void Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  },
  /** A personal best. */
  achievement: () => {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Heavy);
  },
} as const;

export type HapticName = keyof typeof haptics;
