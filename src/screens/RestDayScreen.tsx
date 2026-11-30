import { CuratedSection } from '@/src/components/ds';
import { RestDayActivityCarousel } from '@/src/components/rest/RestDayActivityCarousel';
import { RestDayMobilityCarousel } from '@/src/components/rest/RestDayMobilityCarousel';
import { RestDayTemperedDailyCard } from '@/src/components/rest/RestDayTemperedDailyCard';
import { RestDayWorkoutCarousel } from '@/src/components/rest/RestDayWorkoutCarousel';
import { TEMPERED_DAILY_VIEW_SOURCE } from '@/src/components/temperedDaily/temperedDailyConstants';
import {
  color,
  MIN_TARGET_SIZE,
  radius,
  space,
  typography,
} from '@/src/constants/tokens';
import {
  getTemperedDailyWorkoutById,
  temperedDailyProgram,
} from '@/src/data/temperedDaily';
import { useRoles } from '@/src/hooks/useRoles';
import type { Program } from '@/src/types/program';
import type { SingleWorkout } from '@/src/types/workouts';
import { getRestDaySuggestionsForDay } from '@/src/utils/restDaySuggestions';
import { isTemperedDailyOpenToEveryone } from '@/src/utils/temperedDailyAccess';
import { getTemperedDailyToday } from '@/src/utils/temperedDaily';
import {
  getFavoriteWorkouts,
  toggleFavoriteWorkout,
} from '@/src/utils/storage';
import { COACH_ROLE } from '@/src/utils/workoutAccess';
import { Ionicons } from '@expo/vector-icons';
import { useFocusEffect, router } from 'expo-router';
import React, { useCallback, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';

type RestDayScreenProps = {
  programId: string | null;
  selectedDayIndex: number | null;
  startDate: string | null;
  workoutWeekPattern: Program['daysSplit'] | null;
  /** True when the selected program day is today; gates the Tempered Daily card. */
  isToday: boolean;
  onProgramReset?: () => void;
};

export const RestDayScreen: React.FC<RestDayScreenProps> = ({
  programId,
  selectedDayIndex,
  startDate,
  workoutWeekPattern,
  isToday,
}) => {
  const { isPro, roles, isLoading: accessLoading } = useRoles();
  const [favorites, setFavorites] = useState<string[]>([]);
  const hasRecoveryAccess =
    isPro || roles.includes(COACH_ROLE) || accessLoading;

  const suggestions = useMemo(
    () =>
      getRestDaySuggestionsForDay(
        programId,
        selectedDayIndex ?? 0,
        startDate,
        workoutWeekPattern ?? null
      ),
    [programId, selectedDayIndex, startDate, workoutWeekPattern]
  );

  useFocusEffect(
    useCallback(() => {
      void (async () => {
        try {
          const favs = await getFavoriteWorkouts();
          setFavorites(favs);
        } catch (error) {
          console.error('Failed to load favorite workouts:', error);
        }
      })();
    }, [])
  );

  const handleLockedPress = () => {
    router.push('/records');
  };

  const handleToggleFavorite = async (workout: SingleWorkout) => {
    const newStatus = await toggleFavoriteWorkout(workout.id);
    if (newStatus) {
      setFavorites((prev) => [...prev, workout.id]);
    } else {
      setFavorites((prev) => prev.filter((id) => id !== workout.id));
    }
  };

  const temperedToday = getTemperedDailyToday(temperedDailyProgram, new Date());
  const temperedWorkout = temperedToday.workoutId
    ? (getTemperedDailyWorkoutById(temperedToday.workoutId) ?? null)
    : null;

  const showWorkouts = suggestions.workoutIds.length > 0;
  const showSkillLabs = suggestions.skillWorkoutIds.length > 0;

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header} accessibilityRole="summary">
        <View style={styles.titleRow}>
          <Ionicons
            name="moon-outline"
            size={24}
            color={color.gold}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
          <Text style={styles.title} accessibilityRole="header">
            Rest day
          </Text>
        </View>
        <Text style={styles.subtitle}>
          Your body needs recovery to grow stronger. Take this time to stretch,
          foam roll, or simply take a day off.
        </Text>
        <View style={styles.callout}>
          <Ionicons
            name="information-circle-outline"
            size={18}
            color={color.gold}
            accessibilityElementsHidden
            importantForAccessibility="no-hide-descendants"
          />
          <Text style={styles.calloutText}>
            The suggestions below are optional. Skip them if you need full rest.
          </Text>
        </View>
        {isToday && temperedToday.week && temperedWorkout ? (
          <RestDayTemperedDailyCard
            workout={temperedWorkout}
            theme={temperedToday.week.theme}
            showProBadge={
              !accessLoading &&
              !isPro &&
              !isTemperedDailyOpenToEveryone(new Date())
            }
            onPress={() =>
              router.push(
                `/workout/${temperedWorkout.id}?view_source=${TEMPERED_DAILY_VIEW_SOURCE}`
              )
            }
          />
        ) : null}
      </View>

      {suggestions.recoveryIds.length > 0 ? (
        <View style={styles.section}>
          <CuratedSection
            title="Mobility"
            description={suggestions.context}
            size="medium"
            icon="body-outline"
            style={styles.sectionHeader}
          />
          <RestDayMobilityCarousel
            recoveryIds={suggestions.recoveryIds}
            hasRecoveryAccess={hasRecoveryAccess}
            onLockedPress={handleLockedPress}
          />
        </View>
      ) : null}

      {showWorkouts ? (
        <View style={styles.section}>
          <CuratedSection
            title="If you still want to train"
            description="Proper workouts that shouldn’t wreck tomorrow, only if you feel fresh."
            size="medium"
            icon="barbell-outline"
            style={styles.sectionHeader}
          />
          <RestDayWorkoutCarousel
            workoutIds={suggestions.workoutIds}
            favorites={favorites}
            isPro={isPro || accessLoading}
            roles={roles}
            onToggleFavorite={handleToggleFavorite}
            onLockedPress={handleLockedPress}
          />
        </View>
      ) : null}

      {suggestions.activities.length > 0 ? (
        <View style={styles.section}>
          <CuratedSection
            title="Other ideas"
            description="Easy recovery outside the app. Movement, heat, stillness, or full rest."
            size="medium"
            icon="leaf-outline"
            style={styles.sectionHeader}
          />
          <RestDayActivityCarousel activities={suggestions.activities} />
        </View>
      ) : null}

      {showSkillLabs ? (
        <View style={styles.section}>
          <CuratedSection
            title="Fancy trying something new?"
            description="Skill labs to explore on your own time. Curiosity, not homework."
            size="medium"
            icon="flask-outline"
            style={styles.sectionHeader}
          />
          <RestDayWorkoutCarousel
            workoutIds={suggestions.skillWorkoutIds}
            favorites={favorites}
            isPro={isPro || accessLoading}
            roles={roles}
            onToggleFavorite={handleToggleFavorite}
            onLockedPress={handleLockedPress}
          />
        </View>
      ) : null}

      <View style={styles.actions}>
        <Pressable
          onPress={() => router.push('/workouts')}
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.secondaryButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Browse all workouts"
        >
          <Text style={styles.secondaryButtonText}>Browse all workouts</Text>
        </Pressable>
        <Pressable
          onPress={() => router.push('/recovery')}
          style={({ pressed }) => [
            styles.secondaryButton,
            pressed && styles.secondaryButtonPressed,
          ]}
          accessibilityRole="button"
          accessibilityLabel="Browse all mobility and flows"
        >
          <Text style={styles.secondaryButtonText}>
            Browse all mobility & flows
          </Text>
        </Pressable>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    padding: space.md,
    paddingBottom: space.xl,
  },
  header: {
    marginBottom: space.lg,
    paddingTop: space.md,
    gap: space.sm,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.xs,
  },
  title: {
    ...typography.title1,
    color: color.textPrimary,
    flexShrink: 1,
  },
  subtitle: {
    ...typography.callout,
    color: color.textSecondary,
  },
  callout: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: space.xs,
    padding: space.sm,
    borderRadius: radius.sm,
    backgroundColor: color.goldTint,
  },
  calloutText: {
    ...typography.calloutStrong,
    color: color.gold,
    flex: 1,
  },
  section: {
    marginBottom: space.lg,
  },
  sectionHeader: {
    marginBottom: space.sm,
  },
  actions: {
    gap: space.sm,
    marginTop: space.xs,
  },
  secondaryButton: {
    minHeight: MIN_TARGET_SIZE,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: space.lg,
    borderRadius: radius.pill,
    borderWidth: 1,
    borderColor: color.borderStrong,
  },
  secondaryButtonPressed: {
    backgroundColor: color.surface3,
  },
  secondaryButtonText: {
    ...typography.calloutStrong,
    color: color.textPrimary,
  },
});
