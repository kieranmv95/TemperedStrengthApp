import { Burst, CountdownRing } from '@/src/components/ds';
import { gymClock } from '@/src/constants/gymClock';
import { useGymTimer } from '@/src/hooks/gym-timer-context';
import { useMotion } from '@/src/hooks/useMotion';
import type { GymTimerRuntime } from '@/src/types/gymTimer';
import { formatGymTimerDigits, getDisplay } from '@/src/utils/gymTimer';
import { Ionicons } from '@expo/vector-icons';
import React, { useEffect, useRef, useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { SevenSegmentDigits } from './SevenSegmentDigits';
import { phaseColor } from './gymTimerLabels';

const BLOB_SIZE = 88;
const RING_WIDTH = 4;
const EDGE_MARGIN = 8;
const TAB_BAR_GUARD = 72;
/** Rests above the toast, so a new rest timer never covers its Undo button. */
const TOAST_GUARD = 136;
const DRAG_THRESHOLD = 4;
const FINAL_SECONDS = 3;
const FINAL_SECOND_PEAK = 1.1;
const NEW_TIMER_PEAK = 1.15;
const DIGITS_SIZE = 16;
/** Hours need two more characters inside the same ring. */
const LONG_DIGITS_SIZE = 12;
const SHORT_DIGITS_LENGTH = 5;

type TimerFaceProps = {
  runtime: GymTimerRuntime;
};

/** The clock itself: springs in, drains its ring and beats for the last seconds. */
function TimerFace({ runtime }: TimerFaceProps) {
  const { expand, pause, resume } = useGymTimer();
  const motionHelpers = useMotion();
  const [now, setNow] = useState(() => Date.now());
  const entrance = useSharedValue(motionHelpers.reduceMotion ? 1 : 0);
  const beat = useSharedValue(1);
  const previousSegments = useRef(runtime.segments);
  const { lifecycle } = runtime;
  const isRunning = lifecycle === 'running' || lifecycle === 'lead_in';
  const isDone = lifecycle === 'done';

  const display = getDisplay(runtime, now);
  const { segment, countingUp, remainingSecInSegment } = display;
  const digits = formatGymTimerDigits(display.displaySec);
  const tint = isDone
    ? gymClock.work
    : phaseColor(runtime.config.type, segment?.phase);
  const finalSecond =
    isRunning &&
    remainingSecInSegment !== null &&
    remainingSecInSegment >= 1 &&
    remainingSecInSegment <= FINAL_SECONDS
      ? remainingSecInSegment
      : null;

  useEffect(() => {
    if (!isRunning) {
      return;
    }
    const id = setInterval(() => setNow(Date.now()), 250);
    return () => clearInterval(id);
  }, [isRunning]);

  useEffect(() => {
    entrance.set(motionHelpers.spring(1, 'bouncy'));
  }, [entrance, motionHelpers]);

  useEffect(() => {
    if (finalSecond !== null) {
      beat.set(motionHelpers.bounce(FINAL_SECOND_PEAK));
    }
  }, [finalSecond, beat, motionHelpers]);

  useEffect(() => {
    if (previousSegments.current === runtime.segments) {
      return;
    }
    previousSegments.current = runtime.segments;
    beat.set(motionHelpers.bounce(NEW_TIMER_PEAK));
  }, [runtime.segments, beat, motionHelpers]);

  const faceStyle = useAnimatedStyle(() => ({
    transform: [{ scale: entrance.get() * beat.get() }],
  }));

  const showCheck = isDone && !countingUp;

  return (
    <Animated.View
      style={[
        styles.face,
        {
          boxShadow: `0px 4px 12px rgba(0, 0, 0, 0.5), 0px 0px 22px ${tint}80`,
        },
        faceStyle,
      ]}
    >
      {isDone ? <Burst size={BLOB_SIZE} tint={tint} /> : null}
      {segment && !countingUp && !isDone ? (
        <CountdownRing
          durationMs={segment.durationSec * 1000}
          startedAt={isRunning ? runtime.segmentStartedAt : null}
          elapsedBeforeMs={runtime.segmentElapsedBeforePauseMs}
          size={BLOB_SIZE}
          strokeWidth={RING_WIDTH}
          tint={tint}
          trackColor={gymClock.ghostDigit}
        />
      ) : (
        <View style={[styles.fullRing, { borderColor: tint }]} />
      )}
      <Pressable
        style={styles.press}
        onPress={expand}
        onLongPress={() => {
          if (isRunning) {
            pause();
          } else if (lifecycle === 'paused') {
            resume();
          }
        }}
        accessibilityRole="button"
        accessibilityLabel={
          isDone
            ? 'Gym timer finished. Tap to open. Drag to move.'
            : `Gym timer ${digits}. Tap to open. Long press to pause or resume. Drag to move.`
        }
      >
        {showCheck ? (
          <Ionicons name="checkmark" size={40} color={tint} />
        ) : (
          <>
            <SevenSegmentDigits
              value={digits}
              color={tint}
              fontSize={
                digits.length > SHORT_DIGITS_LENGTH
                  ? LONG_DIGITS_SIZE
                  : DIGITS_SIZE
              }
              paused={lifecycle === 'paused'}
            />
            <Ionicons
              name={
                isDone ? 'checkmark' : lifecycle === 'paused' ? 'play' : 'pause'
              }
              size={14}
              color={gymClock.controlsStrong}
            />
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}

/** Floating gym clock. Always mounted, so it stays where it was dragged. */
export function GymTimerBlob() {
  const { runtime } = useGymTimer();
  const motionHelpers = useMotion();
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const minX = EDGE_MARGIN;
  const maxX = Math.max(minX, width - BLOB_SIZE - EDGE_MARGIN);
  const minY = insets.top + EDGE_MARGIN;
  const lowestY = height - BLOB_SIZE - Math.max(insets.bottom, EDGE_MARGIN);
  const maxY = Math.max(minY, lowestY - TAB_BAR_GUARD);

  const x = useSharedValue(maxX);
  const y = useSharedValue(Math.max(minY, lowestY - TOAST_GUARD));
  const originX = useSharedValue(0);
  const originY = useSharedValue(0);

  const dragGesture = Gesture.Pan()
    .minDistance(DRAG_THRESHOLD)
    .onStart(() => {
      originX.set(x.get());
      originY.set(y.get());
    })
    .onUpdate((event) => {
      x.set(Math.min(maxX, Math.max(minX, originX.get() + event.translationX)));
      y.set(Math.min(maxY, Math.max(minY, originY.get() + event.translationY)));
    })
    .onEnd(() => {
      const snapLeft = x.get() + BLOB_SIZE / 2 < width / 2;
      x.set(motionHelpers.spring(snapLeft ? minX : maxX, 'snappy'));
    });

  const positionStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: x.get() },
      { translateY: Math.min(maxY, Math.max(minY, y.get())) },
    ],
  }));

  if (!runtime || runtime.viewState !== 'minimised') {
    return null;
  }

  return (
    <GestureDetector gesture={dragGesture}>
      <Animated.View style={[styles.position, positionStyle]}>
        <TimerFace runtime={runtime} />
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  position: {
    position: 'absolute',
    top: 0,
    left: 0,
    width: BLOB_SIZE,
    height: BLOB_SIZE,
    zIndex: 999,
  },
  face: {
    flex: 1,
    borderRadius: BLOB_SIZE / 2,
    backgroundColor: gymClock.panel,
  },
  fullRing: {
    ...StyleSheet.absoluteFill,
    borderRadius: BLOB_SIZE / 2,
    borderWidth: RING_WIDTH,
    pointerEvents: 'none',
  },
  press: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
});
