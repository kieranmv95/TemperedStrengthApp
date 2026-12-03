import type {
  StandaloneWorkoutSource,
  TemperedDailyWeek,
  WorkoutBlockBase,
} from '@/src/types/workouts';

/* -------------------------------------------------------------------------- */
/*  TEMPERED DAILY — Block 3: S&C — Week 16: S&C – Test                        */
/* -------------------------------------------------------------------------- */

/*
 * Conventions for every Tempered Daily workout:
 * - Standalone: no workout references another workout or the program.
 *   The weekly wrapper (bottom of file) carries the narrative.
 * - IDs are flat (`td_###`) so workouts can be reused in later blocks.
 * - Two scales on every session: 'RX' and 'Scaled'.
 * - Every session is written for one person training alone. No partner work.
 * - Block order: Warmup → Strength → WOD → Cooldown → Stretch → Additional Work.
 * - Loads written as RPE + % of estimated 1RM so they work without history.
 * - Specialist kit (ski erg, GHD, sled, sandbag) always carries a swap `note`.
 * - No brand or trademark names in any user-facing copy (e.g. CrossFit, Hyrox, AbMat).
 *
 * Test week: a heaviest set of 5 on squat, bench and deadlift (RPE 9, never
 * a 1RM). Everything around the tests is light. Saturday is a repeatable
 * for time benchmark.
 */

/* ------------------------------ Shared blocks ----------------------------- */

const COOLDOWN_FLUSH: WorkoutBlockBase = {
  name: 'Cooldown',
  instructions:
    'Bring the heart rate down before you stretch. Nasal breathing only. If you can not hold a conversation, slow down.',
  movements: ['5 mins easy bike, row or walk'],
};

const STRETCH_LOWER: WorkoutBlockBase = {
  name: 'Stretch',
  instructions:
    'Hold each position for the full time. Breathe out slowly and sink a little deeper on every exhale.',
  movements: [
    '60s Couch Stretch each side',
    '60s Pigeon Stretch each side',
    '60s Elevated Hamstring Stretch each side',
    '60s Deep Squat Hold (hold a rig or pole if needed)',
    '60s Child’s Pose',
  ],
};

const STRETCH_UPPER: WorkoutBlockBase = {
  name: 'Stretch',
  instructions:
    'Hold each position for the full time. Breathe out slowly and sink a little deeper on every exhale.',
  movements: [
    '60s Doorframe Chest Stretch each side',
    '60s Lat Stretch on a rig or bench each side',
    '60s Cross Body Shoulder Stretch each side',
    '10 Thoracic Open Books each side',
    '60s Wrist Flexor Stretch',
  ],
};

const STRETCH_FULL: WorkoutBlockBase = {
  name: 'Stretch',
  instructions:
    'Hold each position for the full time. Breathe out slowly and sink a little deeper on every exhale.',
  movements: [
    '60s Couch Stretch each side',
    '60s Pigeon Stretch each side',
    '60s Lat Stretch on a rig or bench each side',
    '60s Calf Stretch against a wall each side',
    '60s Supine Twist each side',
  ],
};

/* ========================================================================== */
/*  td_106 — Back squat, top set of five                                     */
/* ========================================================================== */

const td106Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Test day. Take the full 10 minutes. Get hot, get mobile, then build the bar slowly.',
  movements: [
    '5 mins easy bike, building to a sweat',
    '10 Cossack Squats (5 each side)',
    '10 Goblet Squats with 3s pause at the bottom',
    '10 Banded Lateral Walks each way',
    '2 x 5 Empty Bar Back Squats',
  ],
};

const td106Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. Light single leg work only. 2 rounds.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    { name: 'Bodyweight Split Squat', value: '10 each leg' },
    '30s Plank',
  ],
};

const td106: StandaloneWorkoutSource = {
  id: 'td_106',
  title: 'Squat Five',
  description:
    'Test day. Build to your heaviest back squat for five: a hard top set at RPE 9, not a one rep max. Patient warmup, smart jumps and at most two top sets. Then an easy flush and a long stretch.',
  estimatedTime: 60,
  disciplines: ['Strength'],
  bodyFocus: ['Lower Body'],
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'bike', 'rower', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'max_reps',
    label: 'Top set of 5 (kg)',
    higherIsBetter: true,
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td106Warmup,
        {
          name: 'Strength: Back Squat Top Set of 5',
          loadExerciseId: 4,
          instructions:
            'Build to one heavy set of 5 and stop around RPE 9: a hard top set with one clean rep still in the tank. Use safeties or spotters. Rest 3 mins between build sets. If the top set moves at RPE 8 or easier, add 2.5–5kg and repeat it once, no more. Never grind a rep that looks unsafe. A good test day ends with a smooth top set, not a grinder. Log the weight of your top set.',
          highlightInstructions: 'Top set of 5 · RPE 9 · Two attempts at most',
          movements: [
            { type: 'divider', note: 'Build · based on 1RM · rest 2 mins' },
            '5 @ {{40}}',
            '3 @ {{55}}',
            '3 @ {{65}}',
            '2 @ {{75}}',
            '1 @ {{80}}',
            {
              name: 'Top set',
              value: '5 @ {{~85-88}}',
              note: 'Around RPE 9. One clean rep left.',
            },
            {
              name: 'Repeat',
              value: '5 reps',
              note: 'Only if the top set was RPE 8 or easier. Add 2.5–5kg.',
            },
          ],
        },
        {
          name: 'WOD: Flush',
          instructions:
            'Not for score. 3 easy rounds to clear the legs. Stay below RPE 5.',
          highlightInstructions: '3 Rounds · Easy',
          movements: ['250m easy Row', '10 Band Pull-Aparts', '10 Dead Bugs'],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td106Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td106Warmup,
        {
          name: 'Strength: Back Squat Top Set of 5',
          instructions:
            'Build to one heavy, clean set of 5 and stop around RPE 8. Depth and position first. Goblet squats are a great option if the barbell is new to you. Rest 2–3 mins between build sets. If the top set was RPE 7 or easier, add 2.5kg and repeat it once, no more. Log the weight of your top set.',
          highlightInstructions: 'Top set of 5 · RPE 8 · Two attempts at most',
          movements: [
            {
              name: 'Build',
              value: '8 / 5 / 3 reps',
              note: 'Add weight in steady jumps. Rest 2 mins.',
            },
            {
              name: 'Top set',
              value: '5 reps',
              note: 'RPE 8. Every rep looks the same.',
            },
            {
              name: 'Repeat',
              value: '5 reps',
              note: 'Only if the top set was RPE 7 or easier. Add 2.5kg.',
            },
          ],
        },
        {
          name: 'WOD: Flush',
          instructions: 'Not for score. 3 easy rounds to clear the legs.',
          highlightInstructions: '3 Rounds · Easy',
          movements: ['200m easy Row', '10 Band Pull-Aparts', '10 Dead Bugs'],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td106Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_107 — Easy flow                                                       */
/* ========================================================================== */

const td107Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions: 'Easy start. Nothing should feel like work.',
  movements: [
    '3 mins very easy bike',
    '10 Cat Cows',
    '10 World’s Greatest Stretch (5 each side)',
    '10 Glute Bridges',
  ],
};

const td107Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. Slow, controlled mobility. Take your time.',
  highlightInstructions: 'Optional',
  movements: [
    '10 90/90 Hip Switches each side',
    '10 Wall Slides',
    '2 mins Deep Squat Hold (accumulate)',
  ],
};

const td107Strength: WorkoutBlockBase = {
  name: 'Strength: Light Pull and Core',
  instructions:
    '3 rounds, rest 60s between rounds. Light and smooth. RPE 5 max. This is for blood flow, not for work.',
  highlightInstructions: '3 Rounds · RPE 5 max',
  movements: [
    { name: 'Ring Rows', value: '10', note: '3s lower, pause at the top.' },
    {
      name: 'Single Arm Dumbbell Row',
      value: '10 each side',
      note: 'Light. Squeeze for 1s at the top.',
    },
    {
      name: 'Dead Bugs',
      value: '12',
      note: 'Slow. Low back stays flat on the floor.',
    },
  ],
};

const td107: StandaloneWorkoutSource = {
  id: 'td_107',
  title: 'Shake Loose',
  description:
    'A light session between the squat and bench tests. Easy pulling and trunk work, then a gentle flow. No score, no pressure. Move well and go home fresh.',
  estimatedTime: 40,
  disciplines: ['Conditioning', 'Gymnastics'],
  bodyFocus: ['Full Body'],
  levels: ['Intermediate', 'Advanced'],
  equipment: ['pull-up bar', 'dumbbell', 'bike', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'notes_only',
    placeholder: 'How you feel, how the legs recovered',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td107Warmup,
        td107Strength,
        {
          name: 'WOD: Easy Flow',
          instructions:
            'Not for score. 3 easy rounds. Stay below RPE 5 and keep the legs loose.',
          highlightInstructions: '3 Rounds · Easy',
          movements: [
            '400m easy Run or Bike',
            '10 Air Squats',
            '10 Band Pull-Aparts',
            '10 Dead Bugs',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td107Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td107Warmup,
        td107Strength,
        {
          name: 'WOD: Easy Flow',
          instructions: 'Not for score. 3 easy rounds. Stay below RPE 5.',
          highlightInstructions: '3 Rounds · Easy',
          movements: [
            '300m easy Run or Bike',
            '10 Air Squats',
            '10 Band Pull-Aparts',
            '10 Dead Bugs',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td107Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_108 — Bench press, top set of five                                    */
/* ========================================================================== */

const td108Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Test day. Take the full 10 minutes. Open the chest, wake up the upper back, then build the bar slowly.',
  movements: [
    '3 mins easy row',
    '15 Band Pull-Aparts',
    '10 Scapular Push-ups',
    '10 Banded Shoulder Dislocates',
    '2 x 10 Empty Bar Bench Press',
  ],
};

const td108Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. 2 rounds, rest 60s. Light shoulder health work.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    { name: 'Face Pulls', value: '15', note: 'Cable or band.' },
    { name: 'Banded External Rotations', value: '12 each side' },
  ],
};

const td108: StandaloneWorkoutSource = {
  id: 'td_108',
  title: 'Bench Five',
  description:
    'Test day. Build to your heaviest bench press for five: a hard top set at RPE 9, not a one rep max. Patient warmup, smart jumps and at most two top sets. Then an easy flush and a long stretch.',
  estimatedTime: 60,
  disciplines: ['Strength'],
  bodyFocus: ['Upper Body'],
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'rower', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'max_reps',
    label: 'Top set of 5 (kg)',
    higherIsBetter: true,
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td108Warmup,
        {
          name: 'Strength: Bench Press Top Set of 5',
          loadExerciseId: 1,
          instructions:
            'Build to one heavy set of 5 and stop around RPE 9: a hard top set with one clean rep still in the tank. Use a spotter or safeties. Rest 3 mins between build sets. If the top set moves at RPE 8 or easier, add 2.5–5kg and repeat it once, no more. Never grind a rep that looks unsafe. A good test day ends with a smooth top set, not a grinder. Log the weight of your top set.',
          highlightInstructions: 'Top set of 5 · RPE 9 · Two attempts at most',
          movements: [
            { type: 'divider', note: 'Build · based on 1RM · rest 2 mins' },
            '8 @ {{40}}',
            '5 @ {{55}}',
            '3 @ {{65}}',
            '2 @ {{75}}',
            '1 @ {{80}}',
            {
              name: 'Top set',
              value: '5 @ {{~85-88}}',
              note: 'Around RPE 9. One clean rep left.',
            },
            {
              name: 'Repeat',
              value: '5 reps',
              note: 'Only if the top set was RPE 8 or easier. Add 2.5–5kg.',
            },
          ],
        },
        {
          name: 'WOD: Flush',
          instructions:
            'Not for score. 3 easy rounds to clear the legs. Stay below RPE 5.',
          highlightInstructions: '3 Rounds · Easy',
          movements: ['250m easy Row', '10 Band Pull-Aparts', '10 Dead Bugs'],
        },
        COOLDOWN_FLUSH,
        STRETCH_UPPER,
        td108Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td108Warmup,
        {
          name: 'Strength: Bench Press Top Set of 5',
          instructions:
            'Build to one heavy, clean set of 5 and stop around RPE 8. Barbell or dumbbells. Use a spotter or safeties with a barbell. Rest 2–3 mins between build sets. If the top set was RPE 7 or easier, add 2.5kg and repeat it once, no more. Log the weight of your top set.',
          highlightInstructions: 'Top set of 5 · RPE 8 · Two attempts at most',
          movements: [
            {
              name: 'Build',
              value: '8 / 5 / 3 reps',
              note: 'Add weight in steady jumps. Rest 2 mins.',
            },
            {
              name: 'Top set',
              value: '5 reps',
              note: 'RPE 8. Every rep looks the same.',
            },
            {
              name: 'Repeat',
              value: '5 reps',
              note: 'Only if the top set was RPE 7 or easier. Add 2.5kg.',
            },
          ],
        },
        {
          name: 'WOD: Flush',
          instructions: 'Not for score. 3 easy rounds to clear the legs.',
          highlightInstructions: '3 Rounds · Easy',
          movements: ['200m easy Row', '10 Band Pull-Aparts', '10 Dead Bugs'],
        },
        COOLDOWN_FLUSH,
        STRETCH_UPPER,
        td108Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_109 — Easy EMOM                                                       */
/* ========================================================================== */

const td109Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Easy start. Loosen the shoulders and hips, then practise the throws.',
  movements: [
    '3 mins easy bike',
    '10 Arm Circles each direction',
    '10 Air Squats',
    '5 Medicine Ball Slams, light',
  ],
};

const td109Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. 2 rounds. Light only.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    { name: 'Calf Raises', value: '15' },
    { name: 'Bodyweight Split Squat', value: '8 each leg' },
  ],
};

const td109Strength: WorkoutBlockBase = {
  name: 'Strength: Medicine Ball Play',
  instructions:
    '3 rounds, rest 60s between rounds. Every rep fast and relaxed. Quality over quantity.',
  highlightInstructions: '3 Rounds · Fast and relaxed',
  movements: [
    { name: 'Medicine Ball Slams', value: '6', note: '10/6kg.' },
    {
      name: 'Rotational Medicine Ball Throw',
      value: '4 each side',
      note: '6–9kg. Throw against a wall or into open space.',
    },
  ],
};

const td109: StandaloneWorkoutSource = {
  id: 'td_109',
  title: 'Just Move',
  description:
    'Fun, light and easy on the body. Medicine ball throws, then a 12 minute EMOM of bike, goblet squats and push-ups that keeps you moving without beating you up. Keep something in the tank for the deadlift.',
  estimatedTime: 40,
  disciplines: ['Metcon'],
  bodyFocus: ['Full Body'],
  format: 'EMOM',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['medicine ball', 'bike', 'kettlebell', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'notes_only',
    placeholder: 'How it felt, any reps missed',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td109Warmup,
        td109Strength,
        {
          name: 'WOD: EMOM 12',
          instructions:
            'Every minute on the minute for 12 minutes, cycling through three stations for 4 rounds. Easy effort, RPE 5. Every station should leave you 25s or more of rest.',
          highlightInstructions: 'EMOM 12 · 3 stations · Easy',
          movements: [
            { name: 'Minute 1', value: '10/8 cal Bike' },
            {
              name: 'Minute 2',
              value: '8 Kettlebell Goblet Squats',
              note: '24/16kg. Light.',
            },
            { name: 'Minute 3', value: '8 Push-ups' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td109Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td109Warmup,
        td109Strength,
        {
          name: 'WOD: EMOM 12',
          instructions:
            'Every minute on the minute for 12 minutes, cycling through three stations for 4 rounds. Easy effort, RPE 5.',
          highlightInstructions: 'EMOM 12 · 3 stations · Easy',
          movements: [
            { name: 'Minute 1', value: '8/6 cal Bike' },
            {
              name: 'Minute 2',
              value: '8 Kettlebell Goblet Squats',
              note: '16/12kg. Light.',
            },
            {
              name: 'Minute 3',
              value: '6 Push-ups',
              note: 'Hands on a box or bench if needed.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td109Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_110 — Deadlift, top set of five                                       */
/* ========================================================================== */

const td110Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Test day. Take the full 10 minutes. Wake up the hamstrings and glutes, then build the bar slowly.',
  movements: [
    '5 mins easy bike, building to a sweat',
    '10 Good Mornings with a light band',
    '10 Glute Bridges with 2s squeeze',
    '10 Banded Lateral Walks each way',
    '2 x 5 Empty Bar Deadlifts',
  ],
};

const td110Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. Light trunk work only. 2 rounds.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    { name: 'Pallof Press', value: '10 each side', note: 'Cable or band.' },
    { name: 'Side Plank', value: '30s each side' },
  ],
};

const td110: StandaloneWorkoutSource = {
  id: 'td_110',
  title: 'Deadlift Five',
  description:
    'Test day. Build to your heaviest deadlift for five: a hard top set at RPE 9, not a one rep max. Patient warmup, smart jumps and at most two top sets. Then an easy flush and a long stretch.',
  estimatedTime: 60,
  disciplines: ['Strength'],
  bodyFocus: ['Lower Body'],
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'bike', 'rower', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'max_reps',
    label: 'Top set of 5 (kg)',
    higherIsBetter: true,
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td110Warmup,
        {
          name: 'Strength: Conventional Deadlift Top Set of 5',
          loadExerciseId: 14,
          instructions:
            'Build to one heavy set of 5 and stop around RPE 9: a hard top set with one clean rep still in the tank. Reset on the floor every rep. Rest 3 mins between build sets. If the top set moves at RPE 8 or easier, add 2.5–5kg and repeat it once, no more. Never grind a rep that looks unsafe. A good test day ends with a smooth top set, not a grinder. Log the weight of your top set.',
          highlightInstructions: 'Top set of 5 · RPE 9 · Two attempts at most',
          movements: [
            { type: 'divider', note: 'Build · based on 1RM · rest 2 mins' },
            '5 @ {{40}}',
            '3 @ {{55}}',
            '3 @ {{65}}',
            '2 @ {{75}}',
            '1 @ {{80}}',
            {
              name: 'Top set',
              value: '5 @ {{~85-88}}',
              note: 'Around RPE 9. One clean rep left.',
            },
            {
              name: 'Repeat',
              value: '5 reps',
              note: 'Only if the top set was RPE 8 or easier. Add 2.5–5kg.',
            },
          ],
        },
        {
          name: 'WOD: Flush',
          instructions:
            'Not for score. 3 easy rounds to clear the legs. Stay below RPE 5.',
          highlightInstructions: '3 Rounds · Easy',
          movements: ['250m easy Row', '10 Band Pull-Aparts', '10 Dead Bugs'],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td110Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td110Warmup,
        {
          name: 'Strength: Deadlift Top Set of 5',
          instructions:
            'Build to one heavy, clean set of 5 and stop around RPE 8. Reset every rep. Trap bar or kettlebell deadlifts are great options. Rest 2–3 mins between build sets. If the top set was RPE 7 or easier, add 2.5kg and repeat it once, no more. Log the weight of your top set.',
          highlightInstructions: 'Top set of 5 · RPE 8 · Two attempts at most',
          movements: [
            {
              name: 'Build',
              value: '8 / 5 / 3 reps',
              note: 'Add weight in steady jumps. Rest 2 mins.',
            },
            {
              name: 'Top set',
              value: '5 reps',
              note: 'RPE 8. Every rep looks the same.',
            },
            {
              name: 'Repeat',
              value: '5 reps',
              note: 'Only if the top set was RPE 7 or easier. Add 2.5kg.',
            },
          ],
        },
        {
          name: 'WOD: Flush',
          instructions: 'Not for score. 3 easy rounds to clear the legs.',
          highlightInstructions: '3 Rounds · Easy',
          movements: ['200m easy Row', '10 Band Pull-Aparts', '10 Dead Bugs'],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td110Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_111 — Benchmark                                                       */
/* ========================================================================== */

const td111Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Build up the running gradually and practise the swing rhythm before the clock starts.',
  movements: [
    '400m easy jog',
    '10 Leg Swings each direction each side',
    '10 Scapular Pull-ups',
    '5 Kettlebell Swings, light',
    '3 Burpees at an easy pace',
  ],
};

const td111Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 2 rounds, rest as needed. Short and simple to finish the block.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    '15 Reverse Flyes or Band Pull-Aparts',
    '12 Hammer Curls',
    '20 Calf Raises',
  ],
};

const td111Strength: WorkoutBlockBase = {
  name: 'Strength: Primer',
  instructions:
    '2 rounds, rest 60s between rounds. Light and smooth. RPE 5 max. Wake the body up, nothing more.',
  highlightInstructions: '2 Rounds · RPE 5 max',
  movements: [
    { name: 'Kettlebell Goblet Squat', value: '8', note: 'Light.' },
    {
      name: 'Push-ups',
      value: '8',
      note: 'Hands on a box or bench if needed.',
    },
    { name: 'Ring Rows', value: '8' },
  ],
};

const td111: StandaloneWorkoutSource = {
  id: 'td_111',
  title: 'Block Closer',
  description:
    'The finish line for the block. A light primer, then one repeatable for time benchmark: run, swings, pull-ups and burpees, three rounds. Write the time down and beat it next time.',
  estimatedTime: 60,
  disciplines: ['Metcon', 'Conditioning', 'Gymnastics'],
  bodyFocus: ['Full Body'],
  format: 'For Time',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['kettlebell', 'pull-up bar', 'rower', 'box'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td111Warmup,
        td111Strength,
        {
          name: 'WOD: 3 Rounds For Time',
          instructions:
            'Three rounds for time, 20 minute cap. Keep this one. It is a block closer you can repeat in a few months to see how far your engine has come. Even splits, break the pull-ups early.',
          highlightInstructions: 'Score: total time · Cap 20 mins',
          movements: [
            '400m Run',
            {
              name: 'Kettlebell Swings',
              value: '21',
              note: '24/16kg, Russian (eye level).',
            },
            '12 Pull-ups',
            '9 Burpees',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td111Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td111Warmup,
        td111Strength,
        {
          name: 'WOD: 3 Rounds For Time',
          instructions:
            'Three rounds for time, 20 minute cap. Keep this one. It is a block closer you can repeat in a few months to see how far your engine has come. Even splits.',
          highlightInstructions: 'Score: total time · Cap 20 mins',
          movements: [
            '300m Run',
            {
              name: 'Kettlebell Swings',
              value: '15',
              note: '16/12kg, Russian (eye level).',
            },
            { name: 'Ring Rows or Banded Pull-ups', value: '10' },
            {
              name: 'Burpees',
              value: '6',
              note: 'Step back and step up if needed.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td111Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_112 — Recovery                                                        */
/* ========================================================================== */

const td112Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions: 'Gentle. Nothing should feel like work.',
  movements: [
    '5 mins very easy bike',
    '10 Cat Cows',
    '10 World’s Greatest Stretch (5 each side)',
    '10 Glute Bridges',
  ],
};

const td112Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. A longer mobility flow. Take your time.',
  highlightInstructions: 'Optional',
  movements: [
    '10 90/90 Hip Switches each side',
    '10 Cossack Squats (5 each side)',
    '2 mins Dead Hang (accumulate)',
    '2 mins Box Breathing (4s in, 4s hold, 4s out, 4s hold)',
  ],
};

const td112Strength: WorkoutBlockBase = {
  name: 'Strength: Tempo Accessories',
  instructions:
    '2 rounds, rest 60s. Light weights, 3 seconds down on every rep. RPE 5 max.',
  highlightInstructions: '2 Rounds · RPE 5 max',
  movements: [
    { name: 'Tempo Goblet Squat', value: '8', note: 'Light. 3s lower.' },
    {
      name: 'Tempo Push-ups',
      value: '8',
      note: '3s lower. Hands on a box if needed.',
    },
    { name: 'Ring Rows', value: '10' },
  ],
};

const td112: StandaloneWorkoutSource = {
  id: 'td_112',
  title: 'Easy Close',
  description:
    'Pure recovery at the end of the block. Light accessories, an easy Zone 2 piece and a long stretch. Leave feeling looser than when you came in.',
  estimatedTime: 55,
  disciplines: ['Conditioning', 'Gymnastics'],
  bodyFocus: ['Full Body'],
  format: 'Intervals',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['kettlebell', 'bike', 'rower', 'pull-up bar', 'box'],
  isPremium: true,
  logSchema: {
    kind: 'notes_only',
    placeholder: 'Total Zone 2 distance, average heart rate, how you feel',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td112Warmup,
        td112Strength,
        {
          name: 'WOD: Zone 2 x 24',
          hrZone: 2,
          instructions:
            'Three 8 minute pieces, no rest between them. Breathe through your nose. If you can not, slow down. Log your total distance in your notes.',
          highlightInstructions: 'Conversational pace only',
          movements: [
            { name: 'Bike', value: '8 mins' },
            { name: 'Row', value: '8 mins' },
            { name: 'Easy Jog or Incline Walk', value: '8 mins' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td112Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td112Warmup,
        td112Strength,
        {
          name: 'WOD: Zone 2 x 18',
          hrZone: 2,
          instructions:
            'Three 6 minute pieces, no rest between them. Breathe through your nose. If you can not, slow down. Log your total distance in your notes.',
          highlightInstructions: 'Conversational pace only',
          movements: [
            { name: 'Bike', value: '6 mins' },
            { name: 'Row', value: '6 mins' },
            { name: 'Brisk Walk', value: '6 mins' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td112Additional,
      ],
    },
  ],
};

/* ------------------------------- Exports ---------------------------------- */

export const temperedDailyWeek16: StandaloneWorkoutSource[] = [
  td106,
  td107,
  td108,
  td109,
  td110,
  td111,
  td112,
];

/* ---------------------------- Weekly wrapper ------------------------------ */

export const temperedDailyWeek16Program: TemperedDailyWeek = {
  id: 'td_week_016',
  weekStart: '2027-01-25',
  blockName: 'S&C',
  theme: 'Strength & Conditioning',
  phase: 'Test',
  description:
    'Test week. Squat on Monday, bench on Wednesday, deadlift on Friday. Build to your heaviest set of five and stop around RPE 9. This is a strong top set, not a one rep max. Everything in between is light and fun. Saturday is a for time benchmark you can repeat in a few months. Log every number. Short on time? Do Monday, Wednesday and Friday, nothing else matters this week.',
  primaryFocus: 'Strength',
  otherFocuses: ['Lower Body', 'Upper Body', 'Conditioning'],
  nextWeekFocus: 'Power – Discovery',
  days: ['td_106', 'td_107', 'td_108', 'td_109', 'td_110', 'td_111', 'td_112'],
};
