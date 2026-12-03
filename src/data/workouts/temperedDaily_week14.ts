import type {
  StandaloneWorkoutSource,
  TemperedDailyWeek,
  WorkoutBlockBase,
} from '@/src/types/workouts';

/* -------------------------------------------------------------------------- */
/*  TEMPERED DAILY — Block 3: S&C — Week 14: S&C – Accumulation                */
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
 * Accumulation week: 5x5 @ 75%, longer metcons (14–30 minutes), the biggest
 * conditioning days on Tuesday and Saturday.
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
/*  td_092 — Back squat, accumulation                                        */
/* ========================================================================== */

const td092Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Lots of squat volume today, so take the warmup seriously. Open the hips and ankles, then groove the pattern with an empty bar.',
  movements: [
    '3 mins easy bike',
    '10 Spiderman Lunges with reach (5 each side)',
    '10 Goblet Squats with 3s pause at the bottom',
    '10 Banded Lateral Walks each way',
    '2 x 5 Empty Bar Back Squats',
  ],
};

const td092Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 3 rounds, rest 60s between rounds. Adductors and trunk that hold a squat together under fatigue.',
  highlightInstructions: '3 Rounds · Optional',
  movements: [
    { name: 'Dumbbell Walking Lunges', value: '20 steps' },
    {
      name: 'Copenhagen Plank',
      value: '20s each side',
      note: 'Bend the top knee on the bench to make it easier.',
    },
    { name: 'Banded Good Mornings', value: '15' },
  ],
};

const td092: StandaloneWorkoutSource = {
  id: 'td_092',
  title: 'Volume Up',
  description:
    'Five sets of five on the back squat. Every set at the same weight, every rep looking the same. Volume is the goal, not grinding. Then a 16 minute AMRAP that leans on the upper body and engine while the legs recover.',
  estimatedTime: 60,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Lower Body'],
  format: 'AMRAP',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'rower', 'dumbbell', 'pull-up bar', 'bike', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'amrap',
    timeCapMinutes: 16,
    roundsLabel: 'Rounds',
    extraRepsLabel: 'Extra reps',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td092Warmup,
        {
          name: 'Strength: Back Squat 5x5',
          loadExerciseId: 4,
          instructions:
            'Warm up to your working weight in 3–4 sets, then complete 5 sets of 5 at the same weight. The first set should feel like RPE 7 and the last like RPE 8. If the last set is slower than RPE 8, go lighter next time. Use safeties if you have them. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '5 x 5 · Same weight every set',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '5 @ {{40}}',
            '3 @ {{55}}',
            '3 @ {{65}}',
            '2 @ {{70}}',
            {
              name: 'Working sets',
              value: '5 x 5 @ {{73-77}}',
              note: 'RPE 7 on set 1, RPE 8 by set 5.',
            },
          ],
        },
        {
          name: 'WOD: AMRAP 16',
          instructions:
            'As many rounds and reps as possible in 16 minutes. Settle into a pace you can hold from start to finish. The push press should be crisp, not grinding.',
          highlightInstructions: 'Score: rounds + reps',
          movements: [
            '12 cal Row',
            {
              name: 'Dumbbell Push Press',
              value: '10',
              note: '2 x 22.5/15kg.',
            },
            '10 Pull-ups',
            '200m Run',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td092Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td092Warmup,
        {
          name: 'Strength: Back Squat 4x8',
          instructions:
            'Warm up to your working weight, then complete 4 sets of 8 at the same weight, RPE 7. Depth and position first. Goblet squats are a great option if the barbell is new to you. Rest 2 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '4 x 8 · Same weight every set',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 5 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '4 x 8 @ RPE 7',
              note: 'Barbell back squat or goblet squat.',
            },
          ],
        },
        {
          name: 'WOD: AMRAP 16',
          instructions:
            'As many rounds and reps as possible in 16 minutes. Steady pace, quality reps.',
          highlightInstructions: 'Score: rounds + reps',
          movements: [
            '10 cal Row',
            {
              name: 'Dumbbell Push Press',
              value: '10',
              note: '2 x 12.5/7.5kg.',
            },
            { name: 'Ring Rows or Banded Pull-ups', value: '8' },
            '150m Run',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td092Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_093 — Big engine                                                      */
/* ========================================================================== */

const td093Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'A long session ahead. Ease into the running and get the shoulders ready for overhead work.',
  movements: [
    '400m easy jog',
    '10 Leg Swings each direction each side',
    '10 Band Pull-Aparts',
    '10 Scapular Pull-ups',
    '250m easy ski erg or row',
  ],
};

const td093Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 3 rounds, rest 45s between rounds. Grip and biceps for pulling under fatigue.',
  highlightInstructions: '3 Rounds · Optional',
  movements: [
    { name: 'Dumbbell Hammer Curls', value: '12' },
    { name: 'Dead Hang', value: '30s' },
    '15 Reverse Flyes',
  ],
};

const td093Strength: WorkoutBlockBase = {
  name: 'Strength: Single Leg and Row',
  instructions:
    '3 rounds, rest 60s between rounds. Controlled and smooth, around RPE 6. Keep your legs fresh for the WOD.',
  highlightInstructions: '3 Rounds · RPE 6',
  movements: [
    {
      name: 'Dumbbell Step-ups',
      value: '10 each leg',
      note: 'Low box. Drive through the heel.',
    },
    {
      name: 'Single Arm Dumbbell Row',
      value: '10 each side',
      note: 'Flat back. Squeeze for 1s at the top.',
    },
  ],
};

const td093: StandaloneWorkoutSource = {
  id: 'td_093',
  title: 'Big Engine',
  description:
    'The biggest conditioning session of the block so far. Light single leg work, then five long rounds of running, ski erg, thrusters and toes to bar. Pace it like a race you want to finish strong.',
  estimatedTime: 60,
  disciplines: ['Metcon', 'Conditioning'],
  bodyFocus: ['Full Body'],
  format: 'For Time',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['dumbbell', 'box', 'ski erg', 'rower', 'pull-up bar'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td093Warmup,
        td093Strength,
        {
          name: 'WOD: 5 Rounds For Time',
          instructions:
            'Five rounds for time, 30 minute cap. This is long. Start slower than you think you need to and try to hold the same split every round.',
          highlightInstructions: 'Score: total time · Cap 30 mins',
          movements: [
            '400m Run',
            {
              name: 'Ski Erg',
              value: '15/12 cal',
              note: 'No ski erg? 15/12 cal row.',
            },
            { name: 'Dumbbell Thrusters', value: '12', note: '2 x 15/10kg.' },
            '9 Toes to Bar',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td093Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td093Warmup,
        td093Strength,
        {
          name: 'WOD: 4 Rounds For Time',
          instructions:
            'Four rounds for time, 30 minute cap. Even pacing. Walking is fine, stopping is not.',
          highlightInstructions: 'Score: total time · Cap 30 mins',
          movements: [
            '300m Run',
            {
              name: 'Ski Erg',
              value: '12/10 cal',
              note: 'No ski erg? 12/10 cal row.',
            },
            { name: 'Dumbbell Thrusters', value: '10', note: '2 x 10/7.5kg.' },
            { name: 'Hanging Knee Raises', value: '9' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td093Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_094 — Bench press, accumulation                                       */
/* ========================================================================== */

const td094Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Open the chest and wake up the upper back before pressing. Pin the shoulder blades back and down on every rep.',
  movements: [
    '3 mins easy bike',
    '15 Band Pull-Aparts',
    '10 Scapular Push-ups',
    '10 Banded External Rotations each side',
    '2 x 10 Empty Bar Bench Press',
  ],
};

const td094Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 3 rounds, rest 60s between rounds. Triceps and rear delts.',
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

const td094: StandaloneWorkoutSource = {
  id: 'td_094',
  title: 'Steady Press',
  description:
    'Five sets of five on the bench press, all at the same weight. Smooth bar path, same touch point, every rep. Then a chipper that works the legs and trunk without more pressing.',
  estimatedTime: 60,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Upper Body'],
  format: 'Chipper',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'bike', 'kettlebell', 'bands', 'dumbbell'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td094Warmup,
        {
          name: 'Strength: Bench Press 5x5',
          loadExerciseId: 1,
          instructions:
            'Warm up to your working weight in 3–4 sets, then complete 5 sets of 5 at the same weight. The first set should feel like RPE 7 and the last like RPE 8. If the last set is slower than RPE 8, go lighter next time. Touch the chest, pause briefly, press. Always use a spotter or safeties. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '5 x 5 · Same weight every set',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '8 @ {{40}}',
            '5 @ {{55}}',
            '3 @ {{65}}',
            '2 @ {{70}}',
            {
              name: 'Working sets',
              value: '5 x 5 @ {{73-77}}',
              note: 'RPE 7 on set 1, RPE 8 by set 5.',
            },
          ],
        },
        {
          name: 'WOD: Chipper For Time',
          instructions:
            'Work through the list in order, 20 minute cap. Break the sit-ups and burpees into small sets early so you never hit failure.',
          highlightInstructions: 'Score: total time · Cap 20 mins',
          movements: [
            '40 cal Bike',
            '50 Air Squats',
            '40 Sit-ups',
            {
              name: 'Kettlebell Swings',
              value: '30',
              note: '24/16kg, Russian (eye level).',
            },
            '20 Burpees',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_UPPER,
        td094Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td094Warmup,
        {
          name: 'Strength: Bench Press 4x8',
          instructions:
            'Warm up to your working weight, then complete 4 sets of 8 at the same weight, RPE 7. Barbell or dumbbells. Use a spotter or safeties with a barbell. Rest 2 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '4 x 8 · Same weight every set',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 5 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '4 x 8 @ RPE 7',
              note: 'Barbell or dumbbell bench press.',
            },
          ],
        },
        {
          name: 'WOD: Chipper For Time',
          instructions:
            'Work through the list in order, 20 minute cap. Small sets, short rests.',
          highlightInstructions: 'Score: total time · Cap 20 mins',
          movements: [
            '30 cal Bike',
            '40 Air Squats',
            '30 Sit-ups',
            {
              name: 'Kettlebell Swings',
              value: '20',
              note: '16/12kg, Russian (eye level).',
            },
            {
              name: 'Burpees',
              value: '12',
              note: 'Step back and step up if needed.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_UPPER,
        td094Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_095 — Five intervals                                                  */
/* ========================================================================== */

const td095Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Build the running gradually and get the pulling muscles active before the first interval.',
  movements: [
    '400m easy jog',
    '10 Leg Swings each direction each side',
    '10 Band Pull-Aparts',
    '10 Scapular Pull-ups',
    '3 x 100m strides, building speed',
  ],
};

const td095Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. 2 rounds, rest 45s between rounds. Light core.',
  highlightInstructions: '2 Rounds · Optional',
  movements: ['12 Dead Bugs', '20s Hollow Hold', '10 Superman Lifts'],
};

const td095: StandaloneWorkoutSource = {
  id: 'td_095',
  title: 'Round and Round',
  description:
    'Heavy chin-ups and rows to build the upper back, then five intervals blending running, burpees and a rowing sprint. The run and burpees are the same every time. Your rowing calories are the score.',
  estimatedTime: 60,
  disciplines: ['Metcon', 'Conditioning', 'Gymnastics'],
  bodyFocus: ['Full Body'],
  format: 'Intervals',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['pull-up bar', 'dumbbell', 'rower', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'max_reps',
    label: 'Total row calories',
    higherIsBetter: true,
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td095Warmup,
        {
          name: 'Strength: Chin-up and Row',
          instructions:
            '4 rounds, rest 60s between rounds. Strict and controlled. Leave a couple of reps in the tank.',
          highlightInstructions: '4 Rounds · RPE 7',
          movements: [
            {
              name: 'Chin-ups',
              value: '5',
              note: 'Palms facing you. 3s lower on every rep.',
            },
            {
              name: 'Single Arm Dumbbell Row',
              value: '8 each side',
              note: 'Heavy, but no twisting.',
            },
          ],
        },
        {
          name: 'WOD: 5 x 5 Min Intervals',
          instructions:
            'Start a new interval every 5 minutes, 5 intervals in total. Complete the run and burpees, then go hard on the rower for whatever time is left. Your score is the total rowing calories across all 5 intervals.',
          highlightInstructions: 'Score: total row calories',
          movements: [
            '300m Run',
            '10 Burpees',
            'Max cal Row in the remaining time',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td095Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td095Warmup,
        {
          name: 'Strength: Chin-up and Row',
          instructions:
            '4 rounds, rest 60s between rounds. Full range on every rep.',
          highlightInstructions: '4 Rounds · RPE 7',
          movements: [
            { name: 'Banded Chin-ups or Ring Rows', value: '6–8' },
            { name: 'Single Arm Dumbbell Row', value: '10 each side' },
          ],
        },
        {
          name: 'WOD: 5 x 5 Min Intervals',
          instructions:
            'Start a new interval every 5 minutes, 5 intervals in total. Complete the run and burpees, then row for whatever time is left. Your score is the total rowing calories.',
          highlightInstructions: 'Score: total row calories',
          movements: [
            '200m Run',
            {
              name: 'Burpees',
              value: '8',
              note: 'Step back and step up if needed.',
            },
            'Max cal Row in the remaining time',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td095Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_096 — Deadlift, accumulation                                          */
/* ========================================================================== */

const td096Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Volume deadlifts today. Wake up the hamstrings and glutes, then groove the hinge.',
  movements: [
    '3 mins easy bike',
    '10 Good Mornings with a light band',
    '10 Glute Bridges with 2s squeeze',
    '10 Kettlebell Romanian Deadlifts',
    '2 x 5 Empty Bar Deadlifts',
  ],
};

const td096Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 3 rounds, rest 60s between rounds. Hamstrings and trunk.',
  highlightInstructions: '3 Rounds · Optional',
  movements: [
    {
      name: 'Nordic Curl Negatives',
      value: '5',
      note: 'Anchor your feet. Lower as slowly as you can, push back up with your hands.',
    },
    { name: 'Kettlebell Gorilla Rows', value: '8 each side' },
    { name: 'Pallof Press', value: '10 each side', note: 'Cable or band.' },
  ],
};

const td096: StandaloneWorkoutSource = {
  id: 'td_096',
  title: 'Heavy Hinge',
  description:
    'Five sets of five on the deadlift. Reset every rep, same stance, same brace. Then take tired legs into a 14 minute AMRAP of rowing, push-ups, goblet squats and sit-ups.',
  estimatedTime: 60,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Lower Body'],
  format: 'AMRAP',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'rower', 'kettlebell', 'bike', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'amrap',
    timeCapMinutes: 14,
    roundsLabel: 'Rounds',
    extraRepsLabel: 'Extra reps',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td096Warmup,
        {
          name: 'Strength: Conventional Deadlift 5x5',
          loadExerciseId: 14,
          instructions:
            'Warm up to your working weight in 3–4 sets, then complete 5 sets of 5 at the same weight. The first set should feel like RPE 7 and the last like RPE 8. If the last set is slower than RPE 8, go lighter next time. Dead stop on the floor every rep, no touch and go. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '5 x 5 · Same weight every set',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '5 @ {{40}}',
            '3 @ {{55}}',
            '3 @ {{65}}',
            '2 @ {{70}}',
            {
              name: 'Working sets',
              value: '5 x 5 @ {{73-77}}',
              note: 'RPE 7 on set 1, RPE 8 by set 5.',
            },
          ],
        },
        {
          name: 'WOD: AMRAP 14',
          instructions:
            'As many rounds and reps as possible in 14 minutes. Your hamstrings are tired, so keep the goblet squats tall and the pace steady.',
          highlightInstructions: 'Score: rounds + reps',
          movements: [
            '12 cal Row',
            '12 Push-ups',
            { name: 'Kettlebell Goblet Squats', value: '12', note: '24/16kg.' },
            '12 Sit-ups',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td096Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td096Warmup,
        {
          name: 'Strength: Deadlift 4x8',
          instructions:
            'Warm up to your working weight, then complete 4 sets of 8 at the same weight, RPE 7. Reset every rep. Trap bar or kettlebell deadlifts are great options. Rest 2 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '4 x 8 · Same weight every set',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 5 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '4 x 8 @ RPE 7',
              note: 'Barbell, trap bar or heavy kettlebell.',
            },
          ],
        },
        {
          name: 'WOD: AMRAP 14',
          instructions:
            'As many rounds and reps as possible in 14 minutes. Steady pace, quality reps.',
          highlightInstructions: 'Score: rounds + reps',
          movements: [
            '10 cal Row',
            {
              name: 'Push-ups',
              value: '10',
              note: 'Hands on a box or bench if needed.',
            },
            { name: 'Kettlebell Goblet Squats', value: '10', note: '16/12kg.' },
            '10 Sit-ups',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td096Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_097 — Grind day                                                       */
/* ========================================================================== */

const td097Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'A long session ahead. Ease into the bike and get the shoulders ready for pressing and pulling.',
  movements: [
    '3 mins easy bike',
    '10 Leg Swings each direction each side',
    '10 Band Pull-Aparts',
    '10 Scapular Pull-ups',
    '5 Dumbbell Push Press, light',
  ],
};

const td097Additional: WorkoutBlockBase = {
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

const td097Strength: WorkoutBlockBase = {
  name: 'Strength: Loaded Carries',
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
      name: 'Overhead Plate Walk',
      value: '20m',
      note: '20/15kg plate, arms locked. No plate? 20m single arm dumbbell overhead carry each side.',
    },
    { name: 'Side Plank', value: '30s each side' },
  ],
};

const td097: StandaloneWorkoutSource = {
  id: 'td_097',
  title: 'Grind Day',
  description:
    'A big Saturday session. Loaded carries replace the barbell, then three 8 minute AMRAPs of bike, push press and pull-ups. Hold the pace and keep the rests honest.',
  estimatedTime: 60,
  disciplines: ['Metcon', 'Conditioning', 'Gymnastics'],
  bodyFocus: ['Full Body'],
  format: 'Intervals',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['dumbbell', 'bike', 'pull-up bar', 'kettlebell', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'notes_only',
    placeholder: 'Rounds and reps from each AMRAP',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td097Warmup,
        td097Strength,
        {
          name: 'WOD: 3 x AMRAP 8',
          instructions:
            'Three 8 minute AMRAPs, rest 3 mins between each. Log the rounds and reps from every one. Hold the same pace each time so the last one matches the first.',
          highlightInstructions: 'Rest 3 mins between AMRAPs',
          movements: [
            '12 cal Bike',
            {
              name: 'Dumbbell Push Press',
              value: '10',
              note: '2 x 22.5/15kg.',
            },
            '8 Pull-ups',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td097Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td097Warmup,
        td097Strength,
        {
          name: 'WOD: 3 x AMRAP 8',
          instructions:
            'Three 8 minute AMRAPs, rest 3 mins between each. Log the rounds and reps from every one.',
          highlightInstructions: 'Rest 3 mins between AMRAPs',
          movements: [
            '10 cal Bike',
            {
              name: 'Dumbbell Push Press',
              value: '8',
              note: '2 x 12.5/7.5kg.',
            },
            { name: 'Ring Rows or Banded Pull-ups', value: '8' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td097Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_098 — Recovery                                                        */
/* ========================================================================== */

const td098Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions: 'Gentle. Nothing should feel like work.',
  movements: [
    '5 mins very easy bike',
    '10 Cat Cows',
    '10 World’s Greatest Stretch (5 each side)',
    '10 Glute Bridges',
  ],
};

const td098Additional: WorkoutBlockBase = {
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

const td098Strength: WorkoutBlockBase = {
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

const td098: StandaloneWorkoutSource = {
  id: 'td_098',
  title: 'Slow Burn',
  description:
    'Longer recovery after the biggest week of volume. Light tempo work, 36 minutes of Zone 2 across three machines and a long stretch. Conversational pace from start to finish.',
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
        td098Warmup,
        td098Strength,
        {
          name: 'WOD: Zone 2 x 36',
          hrZone: 2,
          instructions:
            'Three 12 minute pieces, no rest between them. Breathe through your nose. If you can not, slow down. Log your total distance in your notes.',
          highlightInstructions: 'Conversational pace only',
          movements: [
            { name: 'Bike', value: '12 mins' },
            { name: 'Row', value: '12 mins' },
            { name: 'Easy Jog or Incline Walk', value: '12 mins' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td098Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td098Warmup,
        td098Strength,
        {
          name: 'WOD: Zone 2 x 27',
          hrZone: 2,
          instructions:
            'Three 9 minute pieces, no rest between them. Breathe through your nose. If you can not, slow down. Log your total distance in your notes.',
          highlightInstructions: 'Conversational pace only',
          movements: [
            { name: 'Bike', value: '9 mins' },
            { name: 'Row', value: '9 mins' },
            { name: 'Brisk Walk', value: '9 mins' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td098Additional,
      ],
    },
  ],
};

/* ------------------------------- Exports ---------------------------------- */

export const temperedDailyWeek14: StandaloneWorkoutSource[] = [
  td092,
  td093,
  td094,
  td095,
  td096,
  td097,
  td098,
];

/* ---------------------------- Weekly wrapper ------------------------------ */

export const temperedDailyWeek14Program: TemperedDailyWeek = {
  id: 'td_week_014',
  weekStart: '2027-01-11',
  blockName: 'S&C',
  theme: 'Strength & Conditioning',
  phase: 'Accumulation',
  description:
    'Volume week. Squat, bench and deadlift all move to five sets of five at the same weight, so every set is a chance to practise perfect reps. The conditioning gets longer too, with the biggest sessions of the block on Tuesday and Saturday. Eat well and sleep well this week. Short on time? Prioritise Monday, Wednesday and Friday.',
  primaryFocus: 'Strength',
  otherFocuses: ['Lower Body', 'Upper Body', 'Conditioning'],
  nextWeekFocus: 'S&C – Intensification',
  days: ['td_092', 'td_093', 'td_094', 'td_095', 'td_096', 'td_097', 'td_098'],
};
