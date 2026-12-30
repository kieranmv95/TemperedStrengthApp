import { mockReduceMotion } from '@/jest/mockReduceMotion';
import { Button } from '@/src/components/ds/Button';
import { IconButton } from '@/src/components/ds/IconButton';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import * as Haptics from 'expo-haptics';

describe('Button', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockReduceMotion(false);
  });

  it('fires with a light haptic', async () => {
    const onPress = jest.fn();
    await render(<Button label="Update" onPress={onPress} />);
    await act(async () => {});

    await fireEvent.press(screen.getByRole('button', { name: 'Update' }));

    expect(onPress).toHaveBeenCalledTimes(1);
    expect(Haptics.impactAsync).toHaveBeenCalledWith(
      Haptics.ImpactFeedbackStyle.Light
    );
  });

  it('stays silent when the action has its own haptic', async () => {
    await render(<Button label="Finish" onPress={jest.fn()} haptic={false} />);
    await act(async () => {});

    await fireEvent.press(screen.getByRole('button', { name: 'Finish' }));

    expect(Haptics.impactAsync).not.toHaveBeenCalled();
  });

  it('is busy and ignores presses while loading', async () => {
    const onPress = jest.fn();
    await render(<Button label="Save" onPress={onPress} status="loading" />);
    await act(async () => {});

    const button = screen.getByRole('button', { name: 'Save' });
    expect(button).toBeBusy();
    expect(button).toBeDisabled();
    await fireEvent.press(button);
    expect(onPress).not.toHaveBeenCalled();
  });

  it('can be pressed again straight after succeeding', async () => {
    const onPress = jest.fn();
    const { rerender } = await render(
      <Button label="Done" onPress={onPress} status="loading" />
    );
    await rerender(<Button label="Done" onPress={onPress} status="success" />);

    await fireEvent.press(screen.getByRole('button', { name: 'Done' }));
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});

describe('IconButton', () => {
  it('exposes its label and selected state', async () => {
    const onPress = jest.fn();
    await render(
      <IconButton
        icon="swap-vertical"
        onPress={onPress}
        accessibilityLabel="Reorder sets"
        selected
      />
    );
    await act(async () => {});

    const button = screen.getByRole('button', { name: 'Reorder sets' });
    expect(button).toBeSelected();
    await fireEvent.press(button);
    expect(onPress).toHaveBeenCalledTimes(1);
  });
});
