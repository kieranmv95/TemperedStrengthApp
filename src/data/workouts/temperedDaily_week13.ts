import type {
  StandaloneWorkoutSource,
  TemperedDailyWeek,
  WorkoutBlockBase,
} from '@/src/types/workouts';

/* -------------------------------------------------------------------------- */
/*  TEMPERED DAILY — Block 3: S&C — Week 13: S&C – Discovery                   */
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
 * S&C block: squat, bench and deadlift on Monday, Wednesday and Friday, each
 * followed by a metcon. Tuesday, Thursday and Saturday are mixed conditioning
 * with a light strength piece. Sunday is recovery. No Olympic lifts. Discovery
 * week: 3x5 @ 70%, moderate metcons at RPE 7–8.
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
/*  td_085 — Back squat, discovery                                           */
/* ========================================================================== */

const td085Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Welcome to the new block. Open the hips and ankles, then groove the pattern with an empty bar.',
  movements: [
    '3 mins easy bike',
    '10 Spiderman Lunges with reach (5 each side)',
    '10 Goblet Squats with 3s pause at the bottom',
    '10 Banded Lateral Walks each way',
    '2 x 5 Empty Bar Back Squats',
  ],
};

const td085Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 2 rounds, rest 60s between rounds. Hips and trunk that hold a squat together.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    { name: 'Dumbbell Walking Lunges', value: '16 steps' },
    { name: 'Side Plank', value: '30s each side' },
  ],
};

const td085: StandaloneWorkoutSource = {
  id: 'td_085',
  title: 'Fresh Start',
  description:
    'The first squat of the new block. Three sets of five at a weight you can repeat, every rep looking the same. Then a 12 minute AMRAP to find a pace you can hold. Leave a little in the tank.',
  estimatedTime: 60,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Lower Body'],
  format: 'AMRAP',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'dumbbell', 'pull-up bar', 'bands', 'bike'],
  isPremium: true,
  logSchema: {
    kind: 'amrap',
    timeCapMinutes: 12,
    roundsLabel: 'Rounds',
    extraRepsLabel: 'Extra reps',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td085Warmup,
        {
          name: 'Strength: Back Squat 3x5',
          loadExerciseId: 4,
          instructions:
            'Warm up to your working weight in 3–4 sets, then complete 3 sets of 5 at the same weight. This week is about finding weights you can own: finish every set at RPE 7 with three reps left. Use safeties if you have them. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '3 x 5 · RPE 7 · Leave 3 reps in the tank',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '5 @ {{40}}',
            '3 @ {{55}}',
            '3 @ {{62}}',
            {
              name: 'Working sets',
              value: '3 x 5 @ {{68-72}}',
              note: 'RPE 7. Three good reps left in every set.',
            },
          ],
        },
        {
          name: 'WOD: AMRAP 12',
          instructions:
            'As many rounds and reps as possible in 12 minutes. Pick a pace you could hold for 20 minutes and stay there. Break the pull-ups early so you never hit failure.',
          highlightInstructions: 'Score: rounds + reps',
          movements: [
            '200m Run',
            { name: 'Dumbbell Thrusters', value: '10', note: '2 x 15/10kg.' },
            '8 Pull-ups',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td085Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td085Warmup,
        {
          name: 'Strength: Back Squat 3x8',
          instructions:
            'Warm up to your working weight, then complete 3 sets of 8 at the same weight, RPE 7. Depth and position first. Goblet squats are a great option if the barbell is new to you. Rest 2 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '3 x 8 · RPE 7',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 5 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '3 x 8 @ RPE 7',
              note: 'Barbell back squat or goblet squat.',
            },
          ],
        },
        {
          name: 'WOD: AMRAP 12',
          instructions:
            'As many rounds and reps as possible in 12 minutes. Steady pace, quality reps.',
          highlightInstructions: 'Score: rounds + reps',
          movements: [
            '150m Run',
            { name: 'Dumbbell Thrusters', value: '8', note: '2 x 10/7.5kg.' },
            {
              name: 'Ring Rows or Banded Pull-ups',
              value: '8',
              note: 'Walk your feet forward on ring rows to make them harder.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td085Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_086 — Mixed conditioning                                              */
/* ========================================================================== */

const td086Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Easy start. Raise the heart rate gradually and prepare the hips for swings and jumps.',
  movements: [
    '3 mins easy row',
    '10 Good Mornings with a light band',
    '10 Kettlebell Swings (light)',
    '5 Box Step-ups each leg',
    '5 Burpees at an easy pace',
  ],
};

const td086Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 2 rounds, rest 45s between rounds. Shoulders and trunk.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    '15 Band Pull-Aparts',
    '12 Dumbbell Lateral Raises',
    '30s Hollow Hold',
  ],
};

const td086Strength: WorkoutBlockBase = {
  name: 'Strength: Split Squat and Row',
  instructions:
    '3 rounds, rest 60s between rounds. Controlled and smooth, around RPE 6. Leave plenty for the WOD.',
  highlightInstructions: '3 Rounds · RPE 6',
  movements: [
    {
      name: 'Dumbbell Split Squat',
      value: '8 each leg',
      note: 'Dumbbells at your sides. Back knee kisses the floor.',
    },
    {
      name: 'Single Arm Dumbbell Row',
      value: '10 each side',
      note: 'Flat back. Squeeze for 1s at the top.',
    },
  ],
};

const td086: StandaloneWorkoutSource = {
  id: 'td_086',
  title: 'Four Corners',
  description:
    'A mixed engine session. A light single leg and pull pairing to wake things up, then four rounds of rowing, swings, box jumps and burpees against a 24 minute cap. Smooth beats fast.',
  estimatedTime: 60,
  disciplines: ['Metcon', 'Conditioning'],
  bodyFocus: ['Full Body'],
  format: 'For Time',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['rower', 'kettlebell', 'box', 'dumbbell', 'bands'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td086Warmup,
        td086Strength,
        {
          name: 'WOD: 4 Rounds For Time',
          instructions:
            'Four rounds for time, 24 minute cap. Even splits. Row smooth, swing crisp and land every box jump softly.',
          highlightInstructions: 'Score: total time · Cap 24 mins',
          movements: [
            '500m Row',
            {
              name: 'Kettlebell Swings',
              value: '15',
              note: '24/16kg, Russian (eye level).',
            },
            {
              name: 'Box Jumps',
              value: '12',
              note: '60/50cm. Step down, do not jump down.',
            },
            '9 Burpees',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td086Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td086Warmup,
        td086Strength,
        {
          name: 'WOD: 4 Rounds For Time',
          instructions:
            'Four rounds for time, 24 minute cap. Steady and consistent.',
          highlightInstructions: 'Score: total time · Cap 24 mins',
          movements: [
            '400m Row',
            {
              name: 'Kettlebell Swings',
              value: '12',
              note: '16/12kg, Russian (eye level).',
            },
            {
              name: 'Box Step-ups',
              value: '12',
              note: '50/40cm. Alternate legs.',
            },
            {
              name: 'Burpees',
              value: '6',
              note: 'Step back and step up if needed.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td086Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_087 — Bench press, discovery                                          */
/* ========================================================================== */

const td087Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Open the chest and wake up the upper back. Pin the shoulder blades back and down on every rep.',
  movements: [
    '3 mins easy row',
    '15 Band Pull-Aparts',
    '10 Scapular Push-ups',
    '10 Banded External Rotations each side',
    '2 x 10 Empty Bar Bench Press',
  ],
};

const td087Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 3 rounds, rest 45s between rounds. Triceps and rear delts.',
  highlightInstructions: '3 Rounds · Optional',
  movements: [
    {
      name: 'Close Grip Push-ups',
      value: '12',
      note: 'Hands under the shoulders, elbows tight to the ribs.',
    },
    { name: 'Dumbbell Skull Crushers', value: '12' },
    { name: 'Face Pulls', value: '15', note: 'Cable or band. Elbows high.' },
  ],
};

const td087: StandaloneWorkoutSource = {
  id: 'td_087',
  title: 'Press Start',
  description:
    'The first bench of the block. Three sets of five at a weight you can control. Then a 12 minute EMOM that rotates rowing, squats and sit-ups, so the legs and trunk keep moving without more pressing.',
  estimatedTime: 60,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Upper Body'],
  format: 'EMOM',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'rower', 'dumbbell', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'notes_only',
    placeholder: 'Did every minute hold? Notes',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td087Warmup,
        {
          name: 'Strength: Bench Press 3x5',
          loadExerciseId: 1,
          instructions:
            'Warm up to your working weight in 3–4 sets, then complete 3 sets of 5 at the same weight. This week is about finding weights you can own: finish every set at RPE 7 with three reps left. Touch the chest, pause briefly, press. Always use a spotter or safeties. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '3 x 5 · RPE 7 · Leave 3 reps in the tank',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '8 @ {{40}}',
            '5 @ {{55}}',
            '3 @ {{62}}',
            {
              name: 'Working sets',
              value: '3 x 5 @ {{68-72}}',
              note: 'RPE 7. Three good reps left in every set.',
            },
          ],
        },
        {
          name: 'WOD: EMOM 12',
          instructions:
            'Every minute on the minute for 12 minutes, cycling through three stations for 4 rounds. Finish each station inside the minute and rest for whatever is left. Keep the effort the same every minute.',
          highlightInstructions: 'EMOM 12 · 3 stations',
          movements: [
            { name: 'Minute 1', value: '12/10 cal Row' },
            { name: 'Minute 2', value: '15 Air Squats' },
            { name: 'Minute 3', value: '12 Sit-ups' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_UPPER,
        td087Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td087Warmup,
        {
          name: 'Strength: Bench Press 3x8',
          instructions:
            'Warm up to your working weight, then complete 3 sets of 8 at the same weight, RPE 7. Barbell or dumbbells. Use a spotter or safeties with a barbell. Rest 2 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '3 x 8 · RPE 7',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 5 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '3 x 8 @ RPE 7',
              note: 'Barbell or dumbbell bench press.',
            },
          ],
        },
        {
          name: 'WOD: EMOM 12',
          instructions:
            'Every minute on the minute for 12 minutes, cycling through three stations for 4 rounds. Finish each station inside the minute and rest for whatever is left.',
          highlightInstructions: 'EMOM 12 · 3 stations',
          movements: [
            { name: 'Minute 1', value: '10/8 cal Row' },
            { name: 'Minute 2', value: '12 Air Squats' },
            { name: 'Minute 3', value: '10 Sit-ups' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_UPPER,
        td087Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_088 — Repeatable AMRAPs                                               */
/* ========================================================================== */

const td088Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Build the running gradually. Practise the wall ball and swing rhythm before the clock starts.',
  movements: [
    '400m easy jog',
    '10 Walking Lunges with a twist',
    '10 A-Skips each leg',
    '3 x 60m strides, building speed',
    '5 Wall Balls and 5 Kettlebell Swings, light',
  ],
};

const td088Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. 2 rounds, rest 45s between rounds. Light core.',
  highlightInstructions: '2 Rounds · Optional',
  movements: ['12 Dead Bugs', '20s Hollow Hold', '10 Superman Lifts'],
};

const td088: StandaloneWorkoutSource = {
  id: 'td_088',
  title: 'Quiet Fire',
  description:
    'Short, repeatable bouts. A strict pull and press pairing, then three 4 minute AMRAPs of running, wall balls and swings with two minutes between. Pace the first one so the third matches it.',
  estimatedTime: 60,
  disciplines: ['Metcon', 'Conditioning', 'Gymnastics'],
  bodyFocus: ['Full Body'],
  format: 'Intervals',
  levels: ['Intermediate', 'Advanced'],
  equipment: [
    'pull-up bar',
    'dumbbell',
    'medicine ball',
    'kettlebell',
    'bands',
  ],
  isPremium: true,
  logSchema: {
    kind: 'notes_only',
    placeholder: 'Rounds and reps from each AMRAP',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td088Warmup,
        {
          name: 'Strength: Strict Pull and Press',
          instructions:
            '3 rounds, rest 60s between rounds. Strict and controlled. Leave plenty in the tank.',
          highlightInstructions: '3 Rounds · RPE 7',
          movements: [
            {
              name: 'Strict Pull-ups',
              value: '5',
              note: 'Full dead hang at the bottom.',
            },
            {
              name: 'Dumbbell Strict Press',
              value: '8',
              note: 'Standing. Squeeze the glutes, no leaning back.',
            },
          ],
        },
        {
          name: 'WOD: 3 x AMRAP 4',
          instructions:
            'Three 4 minute AMRAPs, rest 2 mins between each. Log the rounds and reps from every one. Aim for the same score all three times.',
          highlightInstructions: 'Rest 2 mins between AMRAPs',
          movements: [
            '200m Run',
            {
              name: 'Wall Balls',
              value: '10',
              note: '9/6kg to a 3m/2.7m target.',
            },
            {
              name: 'Kettlebell Swings',
              value: '10',
              note: '24/16kg, Russian (eye level).',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td088Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td088Warmup,
        {
          name: 'Strength: Strict Pull and Press',
          instructions:
            '3 rounds, rest 60s between rounds. Full range on every rep.',
          highlightInstructions: '3 Rounds · RPE 7',
          movements: [
            { name: 'Banded Pull-ups or Ring Rows', value: '6–8' },
            {
              name: 'Dumbbell Strict Press',
              value: '8',
              note: 'Lighter dumbbells. Standing.',
            },
          ],
        },
        {
          name: 'WOD: 3 x AMRAP 4',
          instructions:
            'Three 4 minute AMRAPs, rest 2 mins between each. Log the rounds and reps from every one.',
          highlightInstructions: 'Rest 2 mins between AMRAPs',
          movements: [
            '150m Run',
            {
              name: 'Wall Balls',
              value: '8',
              note: '6/4kg to a 2.7m/2.5m target.',
            },
            {
              name: 'Kettlebell Swings',
              value: '8',
              note: '16/12kg, Russian (eye level).',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td088Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_089 — Deadlift, discovery                                             */
/* ========================================================================== */

const td089Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Take a little longer than usual. Wake up the hamstrings and glutes, then groove the hinge.',
  movements: [
    '3 mins easy bike',
    '10 Good Mornings with a light band',
    '10 Glute Bridges with 2s squeeze',
    '10 Kettlebell Romanian Deadlifts',
    '2 x 5 Empty Bar Deadlifts',
  ],
};

const td089Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 2 rounds, rest 60s between rounds. Hamstrings and trunk.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    {
      name: 'Nordic Curl Negatives',
      value: '5',
      note: 'Anchor your feet. Lower as slowly as you can, push back up with your hands.',
    },
    { name: 'Pallof Press', value: '10 each side', note: 'Cable or band.' },
  ],
};

const td089: StandaloneWorkoutSource = {
  id: 'td_089',
  title: 'Pull Through',
  description:
    'The first deadlift of the block. Three sets of five, reset on the floor every rep. Then three rounds of bike, push press and toes to bar to build an engine without punishing the hamstrings.',
  estimatedTime: 60,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Lower Body'],
  format: 'For Time',
  levels: ['Intermediate', 'Advanced'],
  equipment: [
    'barbell',
    'bike',
    'dumbbell',
    'pull-up bar',
    'kettlebell',
    'bands',
  ],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td089Warmup,
        {
          name: 'Strength: Conventional Deadlift 3x5',
          loadExerciseId: 14,
          instructions:
            'Warm up to your working weight in 3–4 sets, then complete 3 sets of 5 at the same weight. This week is about finding weights you can own: finish every set at RPE 7 with three reps left. Dead stop on the floor every rep, no touch and go. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '3 x 5 · RPE 7 · Leave 3 reps in the tank',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '5 @ {{40}}',
            '3 @ {{55}}',
            '3 @ {{62}}',
            {
              name: 'Working sets',
              value: '3 x 5 @ {{68-72}}',
              note: 'RPE 7. Three good reps left in every set.',
            },
          ],
        },
        {
          name: 'WOD: 3 Rounds For Time',
          instructions:
            'Three rounds for time, 16 minute cap. Push the bike, then breathe through the press and the toes to bar. Break the toes to bar into small sets early.',
          highlightInstructions: 'Score: total time · Cap 16 mins',
          movements: [
            '15 cal Bike',
            {
              name: 'Dumbbell Push Press',
              value: '12',
              note: '2 x 22.5/15kg.',
            },
            '9 Toes to Bar',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td089Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td089Warmup,
        {
          name: 'Strength: Deadlift 3x8',
          instructions:
            'Warm up to your working weight, then complete 3 sets of 8 at the same weight, RPE 7. Reset every rep. Trap bar or kettlebell deadlifts are great options. Rest 2 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '3 x 8 · RPE 7',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 5 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '3 x 8 @ RPE 7',
              note: 'Barbell, trap bar or heavy kettlebell.',
            },
          ],
        },
        {
          name: 'WOD: 3 Rounds For Time',
          instructions:
            'Three rounds for time, 16 minute cap. Steady and consistent.',
          highlightInstructions: 'Score: total time · Cap 16 mins',
          movements: [
            '12 cal Bike',
            {
              name: 'Dumbbell Push Press',
              value: '10',
              note: '2 x 12.5/7.5kg.',
            },
            { name: 'Hanging Knee Raises', value: '9' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td089Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_090 — Long chipper                                                    */
/* ========================================================================== */

const td090Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'A long session ahead. Ease into the rowing and wake up the hips and shoulders.',
  movements: [
    '3 mins easy row',
    '10 Leg Swings each direction each side',
    '10 Band Pull-Aparts',
    '10 Air Squats',
    '5 Kettlebell Swings, light',
  ],
};

const td090Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 2 rounds, rest as needed. Short and simple to finish the session.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    '15 Reverse Flyes or Band Pull-Aparts',
    '12 Hammer Curls',
    '20 Calf Raises',
  ],
};

const td090Strength: WorkoutBlockBase = {
  name: 'Strength: Carry and Press Circuit',
  instructions:
    '3 rounds, rest 60s between rounds. Heavy enough that the carries are a real effort, controlled enough that you never drop the load.',
  highlightInstructions: '3 Rounds · RPE 7',
  movements: [
    {
      name: 'Dumbbell Farmer Carry',
      value: '40m',
      note: 'Heavy dumbbells or kettlebells. Tall posture.',
    },
    {
      name: 'Dumbbell Strict Press',
      value: '8',
      note: 'Standing. Squeeze the glutes.',
    },
    { name: 'Side Plank', value: '30s each side' },
  ],
};

const td090: StandaloneWorkoutSource = {
  id: 'td_090',
  title: 'Long Way Round',
  description:
    'The longest session of the week. A carry and press circuit, then a chipper of rowing, squats, swings, step-ups, sit-ups and a run to finish. Break the big numbers into sets and keep moving.',
  estimatedTime: 60,
  disciplines: ['Metcon', 'Conditioning'],
  bodyFocus: ['Full Body'],
  format: 'Chipper',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['rower', 'kettlebell', 'dumbbell', 'box'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td090Warmup,
        td090Strength,
        {
          name: 'WOD: Chipper For Time',
          instructions:
            'Work through the list in order, 25 minute cap. Break the big numbers into sets from the start, for example 4 x 10 swings, and keep the rests short.',
          highlightInstructions: 'Score: total time · Cap 25 mins',
          movements: [
            '30 cal Row',
            '40 Air Squats',
            {
              name: 'Kettlebell Swings',
              value: '30',
              note: '24/16kg, Russian (eye level).',
            },
            {
              name: 'Dumbbell Box Step-ups',
              value: '20',
              note: '2 x 15/10kg, 50/40cm box. Alternate legs.',
            },
            '30 Sit-ups',
            '800m Run',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td090Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td090Warmup,
        td090Strength,
        {
          name: 'WOD: Chipper For Time',
          instructions:
            'Work through the list in order, 25 minute cap. Small sets, short rests.',
          highlightInstructions: 'Score: total time · Cap 25 mins',
          movements: [
            '20 cal Row',
            '30 Air Squats',
            {
              name: 'Kettlebell Swings',
              value: '20',
              note: '16/12kg, Russian (eye level).',
            },
            {
              name: 'Box Step-ups',
              value: '16',
              note: 'Bodyweight, 40cm box. Alternate legs.',
            },
            '20 Sit-ups',
            '600m Run',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td090Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_091 — Recovery                                                        */
/* ========================================================================== */

const td091Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions: 'Gentle. Nothing should feel like work.',
  movements: [
    '5 mins very easy bike',
    '10 Cat Cows',
    '10 World’s Greatest Stretch (5 each side)',
    '10 Glute Bridges',
  ],
};

const td091Additional: WorkoutBlockBase = {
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

const td091Strength: WorkoutBlockBase = {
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

const td091: StandaloneWorkoutSource = {
  id: 'td_091',
  title: 'Settle In',
  description:
    'Easy recovery after the first week back. Light tempo work, 30 minutes of Zone 2 across three machines and a long stretch. Nasal breathing the whole way. Leave fresher than you arrived.',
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
        td091Warmup,
        td091Strength,
        {
          name: 'WOD: Zone 2 x 30',
          hrZone: 2,
          instructions:
            'Three 10 minute pieces, no rest between them. Breathe through your nose. If you can not, slow down. Log your total distance in your notes.',
          highlightInstructions: 'Conversational pace only',
          movements: [
            { name: 'Bike', value: '10 mins' },
            { name: 'Row', value: '10 mins' },
            { name: 'Easy Jog or Incline Walk', value: '10 mins' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td091Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td091Warmup,
        td091Strength,
        {
          name: 'WOD: Zone 2 x 24',
          hrZone: 2,
          instructions:
            'Three 8 minute pieces, no rest between them. Breathe through your nose. If you can not, slow down. Log your total distance in your notes.',
          highlightInstructions: 'Conversational pace only',
          movements: [
            { name: 'Bike', value: '8 mins' },
            { name: 'Row', value: '8 mins' },
            { name: 'Brisk Walk', value: '8 mins' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td091Additional,
      ],
    },
  ],
};

/* ------------------------------- Exports ---------------------------------- */

export const temperedDailyWeek13: StandaloneWorkoutSource[] = [
  td085,
  td086,
  td087,
  td088,
  td089,
  td090,
  td091,
];

/* ---------------------------- Weekly wrapper ------------------------------ */

export const temperedDailyWeek13Program: TemperedDailyWeek = {
  id: 'td_week_013',
  weekStart: '2027-01-04',
  blockName: 'S&C',
  theme: 'Strength & Conditioning',
  phase: 'Discovery',
  description:
    'Welcome to Strength & Conditioning. Four weeks that put a bigger squat, bench and deadlift next to a bigger engine. This week is about finding your weights and your pace. Squat on Monday, bench on Wednesday and deadlift on Friday, all at three sets of five. Every session after the lifting is a proper workout, but nothing should wreck you. Write down your working weights, they decide the loads for the next three weeks. Short on time? Prioritise Monday, Wednesday and Friday.',
  primaryFocus: 'Strength',
  otherFocuses: ['Lower Body', 'Upper Body', 'Conditioning'],
  nextWeekFocus: 'S&C – Accumulation',
  days: ['td_085', 'td_086', 'td_087', 'td_088', 'td_089', 'td_090', 'td_091'],
};
