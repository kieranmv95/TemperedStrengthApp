import { mockReduceMotion } from '@/jest/mockReduceMotion';
import { PBDetectedModal } from '@/src/components/PBDetectedModal';
import { act, fireEvent, render, screen } from '@testing-library/react-native';

async function renderModal(onUpdate: () => void | Promise<void> = jest.fn()) {
  const onDismiss = jest.fn();
  await render(
    <PBDetectedModal
      visible
      exerciseName="Back squat"
      primaryTier={5}
      weightText="100 kg"
      newRecords={[5, 3]}
      onDismiss={onDismiss}
      onUpdate={onUpdate}
    />
  );
  await act(async () => {});
  return { onDismiss };
}

const UPDATE = { name: 'Update 5RM to 100 kg' };

describe('PBDetectedModal', () => {
  beforeEach(() => {
    mockReduceMotion(false);
  });

  it('says what was beaten and can be dismissed straight away', async () => {
    const { onDismiss } = await renderModal();

    expect(
      screen.getByRole('header', { name: 'New personal best' })
    ).toBeOnTheScreen();
    expect(
      screen.getByText('Update your 5RM for Back squat to 100 kg?')
    ).toBeOnTheScreen();
    expect(screen.getByText('This also beats your 3RM.')).toBeOnTheScreen();

    await fireEvent.press(
      screen.getByRole('button', {
        name: 'Dismiss, keep current personal best',
      })
    );
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });

  it('blocks a second update while saving, then allows a retry', async () => {
    let finishSaving = () => {};
    const onUpdate = jest.fn(
      () =>
        new Promise<void>((resolve) => {
          finishSaving = resolve;
        })
    );
    await renderModal(onUpdate);

    await fireEvent.press(screen.getByRole('button', UPDATE));
    expect(screen.getByRole('button', UPDATE)).toBeBusy();
    await fireEvent.press(screen.getByRole('button', UPDATE));
    expect(onUpdate).toHaveBeenCalledTimes(1);

    await act(async () => finishSaving());
    expect(screen.getByRole('button', UPDATE)).toBeEnabled();
  });
});
