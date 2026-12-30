import { mockReduceMotion } from '@/jest/mockReduceMotion';
import { SessionCompleteModal } from '@/src/components/SessionCompleteModal';
import { act, fireEvent, render, screen } from '@testing-library/react-native';
import { withTiming } from 'react-native-reanimated';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const SAFE_AREA_METRICS = {
  frame: { x: 0, y: 0, width: 390, height: 844 },
  insets: { top: 47, left: 0, right: 0, bottom: 34 },
};

async function renderModal(onDismiss = jest.fn()) {
  await render(
    <SafeAreaProvider initialMetrics={SAFE_AREA_METRICS}>
      <SessionCompleteModal visible onDismiss={onDismiss} />
    </SafeAreaProvider>
  );
  await act(async () => {});
  return { onDismiss };
}

describe('SessionCompleteModal', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('congratulates without any performance stats', async () => {
    mockReduceMotion(false);
    const { onDismiss } = await renderModal();

    expect(screen.getByRole('header', { name: 'Good job' })).toBeOnTheScreen();
    expect(screen.getByText('Session complete')).toBeOnTheScreen();
    expect(screen.queryByText(/\d|volume|sets|reps|duration/i)).toBeNull();

    await fireEvent.press(screen.getByRole('button', { name: 'Done' }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('plays the celebration burst once over duration.celebrate', async () => {
    mockReduceMotion(false);
    await renderModal();

    expect(withTiming).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ duration: 700 })
    );
  });

  it('skips the burst under Reduce Motion', async () => {
    mockReduceMotion(true);
    await renderModal();

    expect(withTiming).not.toHaveBeenCalledWith(
      1,
      expect.objectContaining({ duration: 700 })
    );
  });
});
