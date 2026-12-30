import { Badge, Button, Collapsible } from '@/src/components/ds';
import { space } from '@/src/constants/tokens';
import type { ProgramSessionStatus } from '@/src/types/storage';
import React from 'react';
import { StyleSheet, View } from 'react-native';

type ProgramSessionStatusControlsProps = {
  status: ProgramSessionStatus | null;
  expanded: boolean;
  onToggle: () => void;
  onMove?: () => void;
  onComplete: () => void;
  onSkip: () => void;
};

export function ProgramSessionStatusControls({
  status,
  expanded,
  onToggle,
  onMove,
  onComplete,
  onSkip,
}: ProgramSessionStatusControlsProps) {
  const isCompleted = status === 'completed';
  const isSkipped = status === 'skipped';
  const statusLabel = isCompleted ? 'Completed' : isSkipped ? 'Skipped' : null;

  return (
    <Collapsible
      title="Session actions"
      expanded={expanded}
      onToggle={onToggle}
      accessibilityLabel={
        statusLabel ? `Session actions, ${statusLabel}` : 'Session actions'
      }
      accessory={
        statusLabel ? (
          <Badge
            label={statusLabel}
            tone={isCompleted ? 'success' : 'danger'}
          />
        ) : null
      }
    >
      <View style={styles.actions}>
        <Button
          label={isCompleted ? 'Completed' : 'Mark complete'}
          variant={isCompleted ? 'success' : 'secondary'}
          status={isCompleted ? 'success' : 'idle'}
          selected={isCompleted}
          onPress={onComplete}
          haptic={isCompleted}
          accessibilityLabel="Mark session complete"
          style={styles.action}
        />
        <Button
          label={isSkipped ? 'Skipped' : 'Skip session'}
          variant={isSkipped ? 'danger' : 'secondary'}
          icon={isSkipped ? 'close' : undefined}
          selected={isSkipped}
          onPress={onSkip}
          accessibilityLabel="Skip session"
          style={styles.action}
        />
      </View>
      {onMove ? (
        <Button
          label="Move session"
          variant="quiet"
          icon="calendar-outline"
          onPress={onMove}
          accessibilityHint="Choose another day for this session"
        />
      ) : null}
    </Collapsible>
  );
}

const styles = StyleSheet.create({
  actions: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: space.xs,
  },
  action: {
    flexGrow: 1,
    flexBasis: 140,
  },
});
