import type {
  StandaloneWorkoutSource,
  TemperedDailyWeek,
  WorkoutBlockBase,
} from '@/src/types/workouts';

/* -------------------------------------------------------------------------- */
/*  TEMPERED DAILY — Block 3: S&C — Week 15: S&C – Intensification             */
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
 * Intensification week: 5x3 @ 82%, short sharp metcons (3–16 minutes) with
 * long rests so every round can be fast.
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
/*  td_099 — Back squat, intensification                                     */
/* ========================================================================== */

const td099Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Heavy squats today. Take a little longer than usual and make every warmup rep look like a working rep.',
  movements: [
    '3 mins easy bike',
    '10 Cossack Squats (5 each side)',
    '10 Goblet Squats with 3s pause at the bottom',
    '10 Glute Bridges with 2s squeeze',
    '2 x 5 Empty Bar Back Squats',
  ],
};

const td099Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 2 rounds only, rest 60s. Keep it light. Today is about the heavy work.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    { name: 'Goblet Box Squat', value: '10', note: 'Light. Pause on the box.' },
    { name: 'Side Plank', value: '30s each side' },
  ],
};

const td099: StandaloneWorkoutSource = {
  id: 'td_099',
  title: 'Triple Threat',
  description:
    'Heavier weights, fewer reps. Five sets of three on the back squat at a weight that demands your full attention, then a short, sharp swing and burpee finisher. Less total work, more quality.',
  estimatedTime: 50,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Lower Body'],
  format: 'For Time',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'kettlebell', 'bike', 'bands'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td099Warmup,
        {
          name: 'Strength: Back Squat 5x3',
          loadExerciseId: 4,
          instructions:
            'Warm up in 4–5 sets, then complete 5 sets of 3 at around {{82}} of your estimated 1RM (RPE 8). Every triple should be fast and controlled. If the third rep slows right down, take 5kg off. Use safeties if you have them. Rest 3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '5 x 3 · Rest 3 mins',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '5 @ {{40}}',
            '3 @ {{55}}',
            '2 @ {{65}}',
            '1 @ {{75}}',
            {
              name: 'Working sets',
              value: '5 x 3 @ {{82}}',
              note: 'RPE 8. Two good reps left in every set.',
            },
          ],
        },
        {
          name: 'WOD: 21-15-9 For Time',
          instructions:
            'Three rounds of swings and burpees, 10 minute cap. Short and sharp. Go hard from the first swing and hold it.',
          highlightInstructions: 'Score: total time · Cap 10 mins',
          movements: [
            {
              name: 'Kettlebell Swings',
              value: '21-15-9',
              note: '24/16kg, Russian (eye level).',
            },
            { name: 'Burpees', value: '21-15-9' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td099Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td099Warmup,
        {
          name: 'Strength: Back Squat 4x3',
          instructions:
            'Warm up in 4–5 sets, then complete 4 sets of 3 at RPE 7–8: heavy, but every rep looks the same. Depth and position first. Goblet squats are a great option if the barbell is new to you. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '4 x 3 · Rest 2–3 mins',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 3 / 3 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '4 x 3 @ RPE 7–8',
              note: 'Barbell back squat or goblet squat.',
            },
          ],
        },
        {
          name: 'WOD: 15-12-9 For Time',
          instructions:
            'Three rounds of swings and burpees, 10 minute cap. Short and fast.',
          highlightInstructions: 'Score: total time · Cap 10 mins',
          movements: [
            {
              name: 'Kettlebell Swings',
              value: '15-12-9',
              note: '16/12kg, Russian (eye level).',
            },
            {
              name: 'Burpees',
              value: '15-12-9',
              note: 'Step back and step up if needed.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td099Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_100 — Repeat 400s                                                     */
/* ========================================================================== */

const td100Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Build up the running speed gradually. The last strides should feel close to interval pace.',
  movements: [
    '400m easy jog',
    '10 Walking Lunges with a twist',
    '10 A-Skips each leg',
    '3 x 60m strides, building speed',
    '10 Air Squats',
  ],
};

const td100Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. 2 rounds, rest 45s between rounds. Light core.',
  highlightInstructions: '2 Rounds · Optional',
  movements: ['12 Dead Bugs', '20s Hollow Hold', '10 Superman Lifts'],
};

const td100Strength: WorkoutBlockBase = {
  name: 'Strength: Single Leg Primer',
  instructions:
    '2 rounds, rest 60s between rounds. Light and smooth, around RPE 6. Save your legs for the intervals.',
  highlightInstructions: '2 Rounds · RPE 6',
  movements: [
    {
      name: 'Dumbbell Split Squat',
      value: '8 each leg',
      note: 'Light dumbbells at your sides.',
    },
    {
      name: 'Single Arm Dumbbell Row',
      value: '10 each side',
      note: 'Flat back. Squeeze for 1s at the top.',
    },
  ],
};

const td100: StandaloneWorkoutSource = {
  id: 'td_100',
  title: 'Sharp Sprints',
  description:
    'Repeatable speed. A light single leg and row pairing, then repeat 400s with 90 seconds between. Every split should be within a couple of seconds of the first. Fast, not frantic.',
  estimatedTime: 50,
  disciplines: ['Conditioning', 'Metcon'],
  bodyFocus: ['Lower Body'],
  format: 'Intervals',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['dumbbell', 'rower', 'bike', 'bands'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Slowest split', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td100Warmup,
        td100Strength,
        {
          name: 'WOD: 6 x 400m',
          instructions:
            'Six 400m runs, rest 90s after each. Run every one at the same pace, around RPE 8. Log every split. Your score is the slowest split.',
          highlightInstructions: 'Score: slowest split · Rest 90s',
          movements: [
            {
              name: 'Run',
              value: '400m',
              note: 'Rest 90s after each. No track? 90s hard on the bike or 450m on the rower.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td100Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td100Warmup,
        td100Strength,
        {
          name: 'WOD: 5 x 400m',
          instructions:
            'Five 400m runs, rest 90s after each. Run every one at the same pace. Log every split.',
          highlightInstructions: 'Score: slowest split · Rest 90s',
          movements: [
            {
              name: 'Run',
              value: '400m',
              note: 'Rest 90s after each. No track? 90s hard on the bike or 450m on the rower.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td100Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_101 — Bench press, intensification                                    */
/* ========================================================================== */

const td101Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Heavy pressing today. Open the chest, position the shoulders and take your time building up.',
  movements: [
    '3 mins easy row',
    '15 Band Pull-Aparts',
    '10 Scapular Push-ups',
    '10 Banded Shoulder Dislocates',
    '2 x 10 Empty Bar Bench Press',
  ],
};

const td101Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. 2 rounds, rest 60s. Light shoulder health work.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    { name: 'Face Pulls', value: '15', note: 'Cable or band.' },
    { name: 'Banded External Rotations', value: '12 each side' },
  ],
};

const td101: StandaloneWorkoutSource = {
  id: 'td_101',
  title: 'Triple Press',
  description:
    'Five heavy triples on the bench press. Same position every time: feet planted, shoulder blades pinned, bar over the wrists. Then four Tabatas that work the legs and trunk without more pressing.',
  estimatedTime: 55,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Upper Body'],
  format: 'Tabata',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'rower', 'bike', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'max_reps',
    label: 'Total reps and calories',
    higherIsBetter: true,
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td101Warmup,
        {
          name: 'Strength: Bench Press 5x3',
          loadExerciseId: 1,
          instructions:
            'Warm up in 4–5 sets, then complete 5 sets of 3 at around {{82}} of your estimated 1RM (RPE 8). Every triple should be fast and controlled. If the third rep slows right down, take 5kg off. Touch the chest, pause briefly, press. Always use a spotter or safeties. Rest 3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '5 x 3 · Rest 3 mins',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '8 @ {{40}}',
            '5 @ {{55}}',
            '2 @ {{65}}',
            '1 @ {{75}}',
            {
              name: 'Working sets',
              value: '5 x 3 @ {{82}}',
              note: 'RPE 8. Two good reps left in every set.',
            },
          ],
        },
        {
          name: 'WOD: 4 x Tabata',
          instructions:
            'Four Tabatas, each 8 rounds of 20s work and 10s rest. Rest 1 min between Tabatas. Count every rep and calorie. Score is the total across all 32 rounds.',
          highlightInstructions: 'Score: total reps + calories · 19 mins',
          movements: [
            { name: 'Tabata 1: Row', value: 'Max cal' },
            { name: 'Tabata 2: Air Squats', value: 'Max reps' },
            { name: 'Tabata 3: Sit-ups', value: 'Max reps' },
            { name: 'Tabata 4: Bike', value: 'Max cal' },
            {
              type: 'divider',
              note: '20s on, 10s off, 8 rounds each. 1 min rest between.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_UPPER,
        td101Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td101Warmup,
        {
          name: 'Strength: Bench Press 4x3',
          instructions:
            'Warm up in 4–5 sets, then complete 4 sets of 3 at RPE 7–8: heavy, but every rep looks the same. Barbell or dumbbells. Use a spotter or safeties with a barbell. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '4 x 3 · Rest 2–3 mins',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 3 / 3 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '4 x 3 @ RPE 7–8',
              note: 'Barbell or dumbbell bench press.',
            },
          ],
        },
        {
          name: 'WOD: 4 x Tabata',
          instructions:
            'Four Tabatas, each 8 rounds of 20s work and 10s rest. Rest 1 min between Tabatas. Score is the total across all 32 rounds.',
          highlightInstructions: 'Score: total reps + calories · 19 mins',
          movements: [
            { name: 'Tabata 1: Row', value: 'Max cal' },
            { name: 'Tabata 2: Air Squats', value: 'Max reps' },
            { name: 'Tabata 3: Sit-ups', value: 'Max reps' },
            { name: 'Tabata 4: Bike', value: 'Max cal' },
            {
              type: 'divider',
              note: '20s on, 10s off, 8 rounds each. 1 min rest between.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_UPPER,
        td101Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_102 — Short AMRAPs                                                    */
/* ========================================================================== */

const td102Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Get the heart rate up and the shoulders moving before the short, sharp efforts.',
  movements: [
    '3 mins easy row',
    '10 Leg Swings each direction each side',
    '10 Band Pull-Aparts',
    '10 Scapular Pull-ups',
    '5 Dumbbell Thrusters, light',
  ],
};

const td102Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions: 'Optional. 2 rounds, rest 45s between rounds. Light core.',
  highlightInstructions: '2 Rounds · Optional',
  movements: ['12 Dead Bugs', '20s Hollow Hold', '10 Superman Lifts'],
};

const td102: StandaloneWorkoutSource = {
  id: 'td_102',
  title: 'Short Burst',
  description:
    'Short and hard. A heavy strict pull and press pairing, then three 3 minute AMRAPs of rowing, thrusters and pull-ups. Plenty of rest, so every round can be fast.',
  estimatedTime: 50,
  disciplines: ['Metcon', 'Conditioning', 'Gymnastics'],
  bodyFocus: ['Full Body'],
  format: 'Intervals',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['pull-up bar', 'dumbbell', 'rower', 'bands'],
  isPremium: true,
  logSchema: {
    kind: 'notes_only',
    placeholder: 'Rounds and reps from each AMRAP',
  },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td102Warmup,
        {
          name: 'Strength: Strict Pull and Press',
          instructions:
            '3 rounds, rest 90s between rounds. Strict and fast. Leave plenty in the tank.',
          highlightInstructions: '3 Rounds · RPE 7',
          movements: [
            {
              name: 'Strict Pull-ups',
              value: '5',
              note: 'Full dead hang at the bottom.',
            },
            {
              name: 'Dumbbell Strict Press',
              value: '6',
              note: 'Heavy dumbbells. Standing.',
            },
          ],
        },
        {
          name: 'WOD: 3 x AMRAP 3',
          instructions:
            'Three 3 minute AMRAPs, rest 90s between each. Go hard, this is short. Log the rounds and reps from every one.',
          highlightInstructions: 'Rest 90s between AMRAPs',
          movements: [
            '10 cal Row',
            { name: 'Dumbbell Thrusters', value: '8', note: '2 x 15/10kg.' },
            '6 Pull-ups',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td102Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td102Warmup,
        {
          name: 'Strength: Strict Pull and Press',
          instructions:
            '3 rounds, rest 90s between rounds. Full range on every rep.',
          highlightInstructions: '3 Rounds · RPE 7',
          movements: [
            { name: 'Banded Pull-ups or Ring Rows', value: '6–8' },
            { name: 'Dumbbell Strict Press', value: '6', note: 'Standing.' },
          ],
        },
        {
          name: 'WOD: 3 x AMRAP 3',
          instructions:
            'Three 3 minute AMRAPs, rest 90s between each. Go hard, this is short. Log the rounds and reps from every one.',
          highlightInstructions: 'Rest 90s between AMRAPs',
          movements: [
            '8 cal Row',
            { name: 'Dumbbell Thrusters', value: '6', note: '2 x 10/7.5kg.' },
            { name: 'Ring Rows or Banded Pull-ups', value: '6' },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td102Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_103 — Deadlift, intensification                                       */
/* ========================================================================== */

const td103Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Heavy deadlifts today. Wake up the hamstrings and glutes, then take your time building up.',
  movements: [
    '3 mins easy bike',
    '10 Good Mornings with a light band',
    '10 Glute Bridges with 2s squeeze',
    '10 Banded Lateral Walks each way',
    '2 x 5 Empty Bar Deadlifts',
  ],
};

const td103Additional: WorkoutBlockBase = {
  name: 'Additional Work',
  optional: true,
  instructions:
    'Optional. 2 rounds only, rest 60s. Keep it light. Today is about the heavy work.',
  highlightInstructions: '2 Rounds · Optional',
  movements: [
    { name: 'Pallof Press', value: '10 each side', note: 'Cable or band.' },
    { name: 'Side Plank', value: '30s each side' },
  ],
};

const td103: StandaloneWorkoutSource = {
  id: 'td_103',
  title: 'Hinge Triples',
  description:
    'Five heavy triples on the deadlift. Reset every rep, same stance, same brace. Then six short rounds on the bike and wall balls with built-in rest. Hit the same pace every round.',
  estimatedTime: 55,
  disciplines: ['Strength', 'Metcon'],
  bodyFocus: ['Lower Body'],
  format: 'Intervals',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['barbell', 'bike', 'medicine ball', 'bands'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Slowest round', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td103Warmup,
        {
          name: 'Strength: Conventional Deadlift 5x3',
          loadExerciseId: 14,
          instructions:
            'Warm up in 4–5 sets, then complete 5 sets of 3 at around {{82}} of your estimated 1RM (RPE 8). Every triple should be fast and controlled. If the third rep slows right down, take 5kg off. Dead stop on the floor every rep, no touch and go. Rest 3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '5 x 3 · Rest 3 mins',
          movements: [
            { type: 'divider', note: 'Warm-up sets · based on 1RM' },
            '5 @ {{40}}',
            '3 @ {{55}}',
            '2 @ {{65}}',
            '1 @ {{75}}',
            {
              name: 'Working sets',
              value: '5 x 3 @ {{82}}',
              note: 'RPE 8. Two good reps left in every set.',
            },
          ],
        },
        {
          name: 'WOD: 6 Rounds Every 3 Mins',
          instructions:
            'Start a round every 3 minutes, 6 rounds in total. Rest for whatever is left of the 3 minutes. Note each round time. Your score is your slowest round, so do not blow up on round one.',
          highlightInstructions: 'Score: slowest round',
          movements: [
            '12 cal Bike',
            {
              name: 'Wall Balls',
              value: '10',
              note: '9/6kg to a 3m/2.7m target.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td103Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td103Warmup,
        {
          name: 'Strength: Deadlift 4x3',
          instructions:
            'Warm up in 4–5 sets, then complete 4 sets of 3 at RPE 7–8: heavy, but every rep looks the same. Reset every rep. Trap bar or kettlebell deadlifts are great options. Rest 2–3 mins between sets. Record your working weight in your notes.',
          highlightInstructions: '4 x 3 · Rest 2–3 mins',
          movements: [
            {
              name: 'Ramp sets',
              value: '8 / 5 / 3 / 3 reps',
              note: 'Add weight in small jumps.',
            },
            {
              name: 'Working sets',
              value: '4 x 3 @ RPE 7–8',
              note: 'Barbell, trap bar or heavy kettlebell.',
            },
          ],
        },
        {
          name: 'WOD: 6 Rounds Every 3 Mins',
          instructions:
            'Start a round every 3 minutes, 6 rounds in total. Rest for whatever is left. Your score is your slowest round.',
          highlightInstructions: 'Score: slowest round',
          movements: [
            '10 cal Bike',
            {
              name: 'Wall Balls',
              value: '8',
              note: '6/4kg to a 2.7m/2.5m target.',
            },
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_LOWER,
        td103Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_104 — Short chipper                                                   */
/* ========================================================================== */

const td104Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions:
    'Build up the running gradually, then practise the swing and wall ball rhythm before the clock starts.',
  movements: [
    '400m easy jog',
    '10 Leg Swings each direction each side',
    '10 Air Squats',
    '5 Kettlebell Swings, light',
    '5 Wall Balls, light',
  ],
};

const td104Additional: WorkoutBlockBase = {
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

const td104Strength: WorkoutBlockBase = {
  name: 'Strength: Loaded Carries',
  instructions:
    '3 rounds, rest 60s between rounds. Heavy enough that the carries are a real effort, controlled enough that you never drop the load.',
  highlightInstructions: '3 Rounds · RPE 7',
  movements: [
    {
      name: 'Kettlebell Front Rack Carry',
      value: '30m each side',
      note: 'Single kettlebell, 24/16kg. Ribs down.',
    },
    {
      name: 'Dumbbell Farmer Carry',
      value: '40m',
      note: 'Heavy dumbbells or kettlebells. Tall posture.',
    },
  ],
};

const td104: StandaloneWorkoutSource = {
  id: 'td_104',
  title: 'Fast and Loose',
  description:
    'A sharp finish to the week. Loaded carries, then a short chipper of running, swings, burpees and wall balls against a 16 minute cap. Go out hard and hang on. You have a test week to recover.',
  estimatedTime: 50,
  disciplines: ['Metcon', 'Conditioning'],
  bodyFocus: ['Full Body'],
  format: 'Chipper',
  levels: ['Intermediate', 'Advanced'],
  equipment: ['kettlebell', 'dumbbell', 'medicine ball'],
  isPremium: true,
  logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
  blocks: [
    {
      scale: 'RX',
      blocks: [
        td104Warmup,
        td104Strength,
        {
          name: 'WOD: Chipper For Time',
          instructions:
            'Work through the list in order, 16 minute cap. Go out hard. Split the wall balls and burpees into small sets early and keep the rests short.',
          highlightInstructions: 'Score: total time · Cap 16 mins',
          movements: [
            '500m Run',
            {
              name: 'Kettlebell Swings',
              value: '30',
              note: '24/16kg, Russian (eye level).',
            },
            '20 Burpees',
            {
              name: 'Wall Balls',
              value: '30',
              note: '9/6kg to a 3m/2.7m target.',
            },
            '500m Run',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td104Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td104Warmup,
        td104Strength,
        {
          name: 'WOD: Chipper For Time',
          instructions:
            'Work through the list in order, 16 minute cap. Small sets, short rests.',
          highlightInstructions: 'Score: total time · Cap 16 mins',
          movements: [
            '400m Run',
            {
              name: 'Kettlebell Swings',
              value: '20',
              note: '16/12kg, Russian (eye level).',
            },
            {
              name: 'Burpees',
              value: '15',
              note: 'Step back and step up if needed.',
            },
            {
              name: 'Wall Balls',
              value: '20',
              note: '6/4kg to a 2.7m/2.5m target.',
            },
            '400m Run',
          ],
        },
        COOLDOWN_FLUSH,
        STRETCH_FULL,
        td104Additional,
      ],
    },
  ],
};

/* ========================================================================== */
/*  td_105 — Recovery                                                        */
/* ========================================================================== */

const td105Warmup: WorkoutBlockBase = {
  name: 'Warmup',
  instructions: 'Gentle. Nothing should feel like work.',
  movements: [
    '5 mins very easy bike',
    '10 Cat Cows',
    '10 World’s Greatest Stretch (5 each side)',
    '10 Glute Bridges',
  ],
};

const td105Additional: WorkoutBlockBase = {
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

const td105Strength: WorkoutBlockBase = {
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

const td105: StandaloneWorkoutSource = {
  id: 'td_105',
  title: 'Cool Breeze',
  description:
    'Easy recovery after a heavy week. Light tempo work, 30 minutes of Zone 2 across three machines and a long stretch. Next week you test, so arrive fresh.',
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
        td105Warmup,
        td105Strength,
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
        td105Additional,
      ],
    },
    {
      scale: 'Scaled',
      blocks: [
        td105Warmup,
        td105Strength,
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
        td105Additional,
      ],
    },
  ],
};

/* ------------------------------- Exports ---------------------------------- */

export const temperedDailyWeek15: StandaloneWorkoutSource[] = [
  td099,
  td100,
  td101,
  td102,
  td103,
  td104,
  td105,
];

/* ---------------------------- Weekly wrapper ------------------------------ */

export const temperedDailyWeek15Program: TemperedDailyWeek = {
  id: 'td_week_015',
  weekStart: '2027-01-18',
  blockName: 'S&C',
  theme: 'Strength & Conditioning',
  phase: 'Intensification',
  description:
    'Heavy week. Squat, bench and deadlift drop to five sets of three at a heavier weight, and the conditioning gets shorter and sharper so you stay fresh for the lifting. Take every rest between sets and between rounds. Next week you test, so sleep well and eat well. Short on time? Prioritise Monday, Wednesday and Friday.',
  primaryFocus: 'Strength',
  otherFocuses: ['Lower Body', 'Upper Body', 'Conditioning'],
  nextWeekFocus: 'S&C – Test',
  days: ['td_099', 'td_100', 'td_101', 'td_102', 'td_103', 'td_104', 'td_105'],
};
