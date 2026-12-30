import { mockReduceMotion } from '@/jest/mockReduceMotion';
import { Celebration } from '@/src/components/ds/Celebration';
import { CountdownRing } from '@/src/components/ds/CountdownRing';
import { EnterOnMount } from '@/src/components/ds/EnterOnMount';
import { ScreenTransition } from '@/src/components/ds/ScreenTransition';
import { motion } from '@/src/constants/tokens';
import { act, render, screen } from '@testing-library/react-native';
import { Text } from 'react-native';
import { withDelay, withTiming } from 'react-native-reanimated';

function renderRing(startedAt: number | null) {
  return (
    <CountdownRing
      durationMs={90_000}
      startedAt={startedAt}
      elapsedBeforeMs={30_000}
      size={88}
      strokeWidth={4}
      tint="red"
      trackColor="black"
    />
  );
}

describe('motion components', () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockReduceMotion(false);
  });

  it('caps the entrance stagger for long lists', async () => {
    await render(
      <EnterOnMount index={40}>
        <Text>Item</Text>
      </EnterOnMount>
    );
    await act(async () => {});

    expect(withDelay).toHaveBeenCalledWith(
      motion.entranceMaxSteps * motion.entranceStagger,
      expect.anything()
    );
  });

  it('animates screens when the order changes, not on first render', async () => {
    const { rerender } = await render(
      <ScreenTransition order={0}>
        <Text>Monday</Text>
      </ScreenTransition>
    );
    await act(async () => {});
    expect(withTiming).not.toHaveBeenCalled();

    await rerender(
      <ScreenTransition order={1}>
        <Text>Tuesday</Text>
      </ScreenTransition>
    );
    expect(screen.getByText('Tuesday')).toBeOnTheScreen();
    expect(withTiming).toHaveBeenCalledWith(
      0,
      expect.objectContaining({ duration: motion.duration.base })
    );
  });

  it('only fades screens under Reduce Motion', async () => {
    mockReduceMotion(true);
    const { rerender } = await render(
      <ScreenTransition order={0}>
        <Text>Monday</Text>
      </ScreenTransition>
    );
    await act(async () => {});
    await rerender(
      <ScreenTransition order={1}>
        <Text>Tuesday</Text>
      </ScreenTransition>
    );

    expect(withTiming).toHaveBeenCalledTimes(1);
    expect(withTiming).toHaveBeenCalledWith(
      1,
      expect.objectContaining({ duration: motion.reducedFadeDuration })
    );
  });

  it('drains the countdown over the time that is left', async () => {
    jest.spyOn(Date, 'now').mockReturnValue(1_000_000);
    await render(renderRing(990_000));
    await act(async () => {});

    expect(withTiming).toHaveBeenCalledWith(
      0,
      expect.objectContaining({ duration: 50_000 })
    );
    jest.restoreAllMocks();
  });

  it('holds the countdown still while paused', async () => {
    await render(renderRing(null));
    await act(async () => {});

    expect(withTiming).not.toHaveBeenCalled();
  });

  it('shows the celebration without particles under Reduce Motion', async () => {
    mockReduceMotion(true);
    await render(<Celebration icon="trophy" />);
    await act(async () => {});

    expect(withTiming).not.toHaveBeenCalled();
  });
});
