import {
  FilterChip,
  IOS_KEYBOARD_DONE_ACCESSORY_ID,
  IosKeyboardDoneAccessory,
} from '@/src/components/ds';
import { PbModalDateTimeField } from '@/src/components/PbModalDateTimeField';
import {
  color,
  elevation,
  MIN_TARGET_SIZE,
  radius,
  space,
  typography,
} from '@/src/constants/tokens';
import { getExerciseById } from '@/src/data/exercises';
import { useWeightUnit } from '@/src/hooks/useWeightUnit';
import type { RepMax } from '@/src/types/personalBests';
import { formatRepMaxLabel, REP_MAX_ORDER } from '@/src/utils/personalBests';
import { savePersonalBest } from '@/src/utils/storage';
import { parseUserWeightInputToKg } from '@/src/utils/weightUnits';
import React, { useCallback, useState } from 'react';
import {
  Alert,
  Keyboard,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

type LogPersonalBestModalProps = {
  exerciseId: number;
  onDismiss: () => void;
  onSaved: () => void | Promise<void>;
};

/**
 * Modal to log a lift PB without leaving the current screen.
 * Mirrors the Log lift flow on the exercise records screen.
 * Mount fresh when opened so form state starts clean.
 */
export function LogPersonalBestModal({
  exerciseId,
  onDismiss,
  onSaved,
}: LogPersonalBestModalProps) {
  const { unit: weightUnit } = useWeightUnit();
  const exercise = getExerciseById(exerciseId);
  const exerciseName = exercise?.name ?? 'this lift';

  const [selectedTier, setSelectedTier] = useState<RepMax>(1);
  const [weightInput, setWeightInput] = useState('');
  const [logDate, setLogDate] = useState(() => new Date());
  const [saving, setSaving] = useState(false);

  const dismiss = useCallback(() => {
    Keyboard.dismiss();
    onDismiss();
  }, [onDismiss]);

  const handleSave = useCallback(async () => {
    if (saving) {
      return;
    }
    const wKg = parseUserWeightInputToKg(weightInput, weightUnit);
    if (wKg === null || !Number.isFinite(wKg) || wKg <= 0) {
      Alert.alert('Invalid weight', 'Enter a weight greater than zero.');
      return;
    }
    setSaving(true);
    try {
      const { isPR, tiersWithNewRows } = await savePersonalBest(
        exerciseId,
        selectedTier,
        wKg,
        logDate.toISOString()
      );
      if (tiersWithNewRows.length === 0) {
        Alert.alert('Error', 'Could not save lift.');
        return;
      }
      Keyboard.dismiss();
      onDismiss();
      if (isPR) {
        const labels = tiersWithNewRows.map(formatRepMaxLabel).join(', ');
        Alert.alert('New personal best', `Updated: ${labels}.`);
      } else {
        Alert.alert(
          'Lift logged',
          `Saved to ${formatRepMaxLabel(selectedTier)} history.`
        );
      }
      await onSaved();
    } catch (error) {
      console.error('Error saving personal best from workout:', error);
      Alert.alert('Error', 'Could not save personal best.');
    } finally {
      setSaving(false);
    }
  }, [
    saving,
    exerciseId,
    weightInput,
    weightUnit,
    selectedTier,
    logDate,
    onDismiss,
    onSaved,
  ]);

  return (
    <Modal visible transparent animationType="fade" onRequestClose={dismiss}>
      <View style={styles.modalOverlay}>
        <View
          style={[styles.modalCard, elevation.overlay]}
          accessibilityViewIsModal
          onAccessibilityEscape={dismiss}
        >
          <ScrollView
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.modalContent}
          >
            <Text style={styles.modalTitle} accessibilityRole="header">
              Log new PB
            </Text>
            <Text style={styles.modalSubtitle}>{exerciseName}</Text>
            <View style={styles.modalField}>
              <Text
                style={styles.modalLabel}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                Rep max
              </Text>
              <View style={styles.tierChips}>
                {REP_MAX_ORDER.map((tier) => (
                  <FilterChip
                    key={tier}
                    label={formatRepMaxLabel(tier)}
                    selected={selectedTier === tier}
                    onPress={() => setSelectedTier(tier)}
                    accessibilityLabel={`Rep max ${formatRepMaxLabel(tier)}`}
                  />
                ))}
              </View>
            </View>
            <View style={styles.modalField}>
              <Text
                style={styles.modalLabel}
                accessibilityElementsHidden
                importantForAccessibility="no-hide-descendants"
              >
                Weight ({weightUnit})
              </Text>
              <TextInput
                style={styles.weightInput}
                value={weightInput}
                onChangeText={setWeightInput}
                keyboardType="decimal-pad"
                inputAccessoryViewID={IOS_KEYBOARD_DONE_ACCESSORY_ID}
                onSubmitEditing={() => Keyboard.dismiss()}
                placeholder={weightUnit}
                placeholderTextColor={color.textTertiary}
                accessibilityLabel={`Weight in ${weightUnit}`}
              />
            </View>
            <PbModalDateTimeField value={logDate} onChange={setLogDate} />
            <IosKeyboardDoneAccessory />
            <View style={styles.modalActions}>
              <Pressable
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.modalCancel,
                  pressed && styles.modalCancelPressed,
                ]}
                onPress={dismiss}
                disabled={saving}
                accessibilityRole="button"
                accessibilityLabel="Cancel"
                accessibilityState={{ disabled: saving }}
              >
                <Text style={styles.modalCancelText}>Cancel</Text>
              </Pressable>
              <Pressable
                style={({ pressed }) => [
                  styles.modalButton,
                  styles.modalSave,
                  pressed && styles.modalSavePressed,
                  saving && styles.modalButtonBusy,
                ]}
                onPress={() => {
                  void handleSave();
                }}
                disabled={saving}
                accessibilityRole="button"
                accessibilityLabel={saving ? 'Saving' : 'Save personal best'}
                accessibilityState={{ disabled: saving, busy: saving }}
              >
                <Text style={styles.modalSaveText}>
                  {saving ? 'Saving…' : 'Save'}
                </Text>
              </Pressable>
            </View>
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: color.scrim,
    justifyContent: 'center',
    paddingHorizontal: space.md,
  },
  modalCard: {
    backgroundColor: color.surface1,
    borderRadius: radius.lg,
    padding: space.xl,
    maxHeight: '90%',
  },
  modalContent: {
    gap: space.md,
  },
  modalTitle: {
    ...typography.title2,
    color: color.textPrimary,
  },
  modalSubtitle: {
    ...typography.callout,
    color: color.textSecondary,
    marginTop: -space.sm,
  },
  modalField: {
    gap: space.xxs,
  },
  modalLabel: {
    ...typography.captionStrong,
    color: color.textSecondary,
  },
  tierChips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
  },
  weightInput: {
    ...typography.numericMedium,
    minHeight: MIN_TARGET_SIZE + space.xxs,
    paddingHorizontal: space.sm,
    paddingVertical: space.xs,
    borderRadius: radius.sm,
    borderWidth: 1,
    borderColor: color.borderStrong,
    backgroundColor: color.surface2,
    color: color.textPrimary,
  },
  modalActions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
    marginTop: space.xs,
  },
  modalButton: {
    flexGrow: 1,
    flexBasis: 120,
    minHeight: MIN_TARGET_SIZE,
    borderRadius: radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalButtonBusy: {
    opacity: 0.6,
  },
  modalCancel: {
    borderWidth: 1,
    borderColor: color.borderStrong,
  },
  modalCancelPressed: {
    backgroundColor: color.surface3,
  },
  modalCancelText: {
    ...typography.calloutStrong,
    color: color.textPrimary,
  },
  modalSave: {
    backgroundColor: color.gold,
  },
  modalSavePressed: {
    backgroundColor: color.goldStrong,
  },
  modalSaveText: {
    ...typography.calloutStrong,
    color: color.onGold,
  },
});
