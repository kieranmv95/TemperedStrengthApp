import type {
  StandaloneWorkoutSource,
  WorkoutBlockBase,
} from '@/src/types/workouts';

const COOLDOWN_FLUSH: WorkoutBlockBase = {
  name: 'Cooldown',
  instructions:
    'Bring the heart rate down before you stretch. Nasal breathing only. If you can not hold a conversation, slow down.',
  movements: ['5 mins easy bike, row or walk'],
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

export const wods: StandaloneWorkoutSource[] = [
  {
    id: 'f_04',
    title: 'The Century',
    description:
      'A benchmark test of mental grit. The goal is to finish 100 burpees as fast as possible.',
    estimatedTime: 20,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'Chipper',
    levels: ['Intermediate'],
    collections: ['Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        movements: [
          '3 mins joint Prep: Wrist circles, arm swings, 20 Jumping Jacks',
        ],
      },
      {
        name: 'Workout',
        instructions:
          'Go at 80% pace for the first 50, then accelerate. Target: Under 8 mins.',
        highlightInstructions: 'As fast as possible for time.',
        movements: ['100 Burpees for time'],
      },
    ],
    equipment: [],
  },
  {
    id: 'f_01',
    title: 'The Triple Stack',
    description:
      'Classic AMRAP. Aim for a consistent pace you can maintain for the full duration. Target 5+ rounds.',
    estimatedTime: 15,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'AMRAP',
    levels: ['Intermediate'],
    partner: 'option',
    isPremium: false,
    blocks: [
      {
        scale: 'Individual',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
          },
          {
            name: '15 Min AMRAP',
            instructions:
              'As many rounds as possible in 15 mins. No scheduled rest; rest only as needed.',
            highlightInstructions: 'Rest only as needed.',
            movements: ['10 Burpees', '20 Air Squats', '30 Sit-ups'],
          },
        ],
      },
      {
        scale: 'Partner',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
          },
          {
            name: '20 Min AMRAP',
            instructions:
              'Each partner completes half the reps then swaps. e.g. 5-5 burpees, 10-10 air squats etc. As many rounds as possible in 20 mins. No scheduled rest; rest only as needed.',
            highlightInstructions:
              'Each partner completes half the reps then swaps.',
            movements: ['10 Burpees', '20 Air Squats', '30 Sit-ups'],
          },
        ],
      },
    ],
    equipment: [],
  },
  {
    id: 'f_02',
    title: 'Death by 10 Metres',
    description:
      'An EMOM shuttle test with a twist. Each round you add a sprint, and a movement penalty. Starts easy, becomes a full-body lung burner fast.',
    estimatedTime: 25,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'EMOM',
    levels: ['Advanced'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
      },
      {
        name: 'Death by 10 Metres',
        instructions:
          'Start clock. Each minute, complete the required sprints PLUS the movement penalty for that round. Add one sprint every minute. Continue until you cannot complete the work within the minute.',
        highlightInstructions: 'Continue adding 1 sprint per minute',
        movements: [
          '00:00 - 01:00: 10m sprint then 5 Burpees',
          '01:00 - 02:00: 2 x 10m sprints then 10 Push-ups',
          '02:00 - 03:00: 3 x 10m sprints then 15 Air Squats',
          '03:00 - 04:00: 4 x 10m sprints then 5 Burpees',
          '04:00 - 05:00+: Continue adding 1 sprint per minute until failure',
        ],
      },
    ],
    equipment: [],
  },
  {
    id: 'f_10',
    title: 'Hip Snap',
    description:
      'Posterior chain power, built one swing at a time. The reps climb every two minutes so there is no cruising. Flat back, aggressive hip snap, and let the bell float.',
    estimatedTime: 10,
    disciplines: ['Metcon', 'Conditioning'],
    bodyFocus: ['Full Body'],
    format: 'EMOM',
    levels: ['Intermediate'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '10 Hip Hinges',
          '5 Pushups',
          '5 Romanian Deadlifts (light KB)',
          '5 KB Deadlifts (working weight)',
        ],
      },
      {
        name: 'EMOM 10',
        instructions:
          'Perform the reps at the start of every minute. Rest for the remainder. Reps climb every 2 minutes so pace yourself on the early rounds. If form breaks, drop the reps not the bell.',
        highlightInstructions: 'Drop the reps not the bell.',
        movements: [
          '0:00-02:00: 12KB Swings',
          '02:00-04:00: 15KB Swings',
          '04:00-06:00: 18KB Swings',
          '06:00-08:00: 21KB Swings',
          '08:00-10:00: 24KB Swings',
        ],
      },
      {
        name: 'Cooldown',
        mobilityFlow: 'r_06',
        mobilityFlowCopy: 'Hip Flow',
        highlightInstructions: 'Or:',
        movements: [
          "60s Child's Pose",
          '60s Glute Bridge Hold',
          '60s Standing Forward Fold',
        ],
      },
    ],
    equipment: ['kettlebell'],
  },
  {
    id: 'f_13',
    title: 'Four Minutes of Fury',
    description:
      '4 minutes. That is all. But if you are not redlining by round 4 you are not working hard enough. Tabata protocol: 20 seconds all-out, 10 seconds to survive. Eight rounds, alternating between two movements. No excuses.',
    estimatedTime: 10,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'Tabata',
    levels: ['Advanced'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '10 High Knees',
          '5 Inchworms',
          '5 Explosive Jump Squats',
          '5 Burpees',
        ],
      },
      {
        name: 'Tabata',
        instructions:
          'Alternate between Jump Squats and Burpees each round. 20 seconds all-out, 10 seconds rest. Count your reps and try to hold consistent numbers across all 8 rounds.',
        highlightInstructions: '20s Work + 10s Rest Per round x 8 Rounds',
        movements: [
          'Round 1: Jump Squats',
          'Round 2: Burpees',
          'Round 3: Jump Squats',
          'Round 4: Burpees',
          'Round 5: Jump Squats',
          'Round 6: Burpees',
          'Round 7: Jump Squats',
          'Round 8: Burpees',
        ],
      },
    ],
    equipment: [],
  },
  {
    id: 'f_15',
    title: 'The Endless Climb',
    description:
      'A ladder that never stops climbing. Every round adds 2 reps to both movements and the clock does not care. Pace yourself early or blow up before the halfway mark. Your score is the round you reach when time is called.',
    estimatedTime: 18,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'AMRAP',
    levels: ['Intermediate'],
    partner: 'option',
    isPremium: true,
    blocks: [
      {
        scale: 'Individual',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: ['2 Rounds: 5 Air Squats, 5 Burpees'],
          },
          {
            name: '10 Min AMRAP',
            instructions:
              'Start at 2 reps and add 2 each round. No scheduled rest, move at a pace you can sustain. When time is called, record the round you completed as your score.',
            highlightInstructions: 'Start at 2 reps and add 2 each round.',
            movements: [
              'Round 1: 2 Burpees, 2 Air Squats',
              'Round 2: 4 Burpees, 4 Air Squats',
              'Round 3: 6 Burpees, 6 Air Squats',
              'Round 4: 8 Burpees, 8 Air Squats',
              'Round 5: 10 Burpees, 10 Air Squats',
              'Continue adding 2 reps each round until time is called',
            ],
          },
        ],
      },
      {
        scale: 'Partner',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: ['2 Rounds: 5 Air Squats, 5 Burpees'],
          },
          {
            name: '10 Min AMRAP',
            instructions:
              'Start at 2 reps and add 2 each round. Alternate the burpees and share the squats. No scheduled rest, move at a pace you can sustain. When time is called, record the round you completed as your score.',
            highlightInstructions: 'Alternate Burpees, share the squats.',
            movements: [
              'Round 1: 2 Burpees, 2 Air Squats',
              'Round 2: 4 Burpees, 4 Air Squats',
              'Round 3: 6 Burpees, 6 Air Squats',
              'Round 4: 8 Burpees, 8 Air Squats',
              'Round 5: 10 Burpees, 10 Air Squats',
              'Continue adding 2 reps each round until time is called',
            ],
          },
        ],
      },
    ],
    equipment: [],
  },
  {
    id: 'f_18',
    title: 'Ground & Pound',
    description:
      'Core tension, shoulder stability and leg power, all without touching a single piece of kit. Each minute has two movements that fight each other in the best way. Get through both and the rest of the minute is yours.',
    estimatedTime: 18,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'EMOM',
    levels: ['Intermediate'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['10 Push-ups'],
      },
      {
        name: 'EMOM 10',
        instructions:
          'Complete both movements at the start of each minute. Whatever time is left is your rest. Keep quality high throughout, this is not a race.',
        movements: [
          '00:00 - 01:00: 10 Push-ups, 10 Jump Squats',
          '01:00 - 02:00: 10 Push-ups, 10 Jump Squats',
          '02:00 - 03:00: 12 Push-ups, 12 Jump Squats',
          '03:00 - 04:00: 12 Push-ups, 12 Jump Squats',
          '04:00 - 05:00: 14 Push-ups, 14 Jump Squats',
          '05:00 - 06:00: 14 Push-ups, 14 Jump Squats',
          '06:00 - 07:00: 16 Push-ups, 16 Jump Squats',
          '07:00 - 08:00: 16 Push-ups, 16 Jump Squats',
          '08:00 - 09:00: 18 Push-ups, 18 Jump Squats',
          '09:00 - 10:00: 18 Push-ups, 18 Jump Squats',
        ],
      },
    ],
    equipment: [],
  },
  {
    id: 'f_30',
    title: 'Cindy (Bodyweight AMRAP)',
    description:
      'The classic 20-minute bodyweight engine test. Smooth is fast. Keep sets crisp.',
    estimatedTime: 20,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'AMRAP',
    levels: ['Intermediate'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '6 mins easy cardio',
          '6–8 pull-ups (or ring rows), 8 push-ups, 10 air squats',
        ],
      },
      {
        name: '20 Min AMRAP',
        instructions: 'As many rounds as possible in 20 mins.',
        movements: ['5 Pull-ups', '10 Push-ups', '15 Air Squats'],
      },
    ],
    equipment: ['pull-up bar'],
  },
  {
    id: 'f_31',
    title: 'Fran (Thrusters and Pull-ups)',
    description:
      'A fast, brutal classic. Sprint the barbell, survive the pull-ups.',
    estimatedTime: 15,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Upper Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['10 Thrusters (empty bar)', '6 Pull-ups (or ring rows)'],
      },
      {
        name: '21-15-9 For Time',
        instructions:
          'Work through 21 of each movement then drop to 15 then 9 until completion.',
        highlightInstructions:
          'Scale load to keep the thrusters unbroken or 2 sets max.',
        movements: ['Thrusters', 'Pull-ups'],
      },
    ],
    equipment: ['barbell', 'pull-up bar'],
  },
  {
    id: 'f_32',
    title: 'Helen (Run, KB, Pull-ups)',
    description:
      'Short rounds, high output. The run is your limiter. The swings are your tax.',
    estimatedTime: 20,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '400m Easy Run',
          '10 KB swings (light)',
          '5 pull-ups (or ring rows)',
        ],
      },
      {
        name: '3 Rounds For Time',
        instructions:
          '3 Rounds for time, as fast as possible with minimal break, no scheduled rest.',
        highlightInstructions:
          'Scale the swing weight so every rep is powerful and unbroken.',
        movements: ['400m Run', '21 KB Swings', '12 Pull-ups'],
      },
    ],
    equipment: ['kettlebell', 'pull-up bar'],
  },
  {
    id: 'f_33',
    title: 'Annie (Skipping and Sitting)',
    description:
      'A pure midline and engine burner. Keep the jump rope relaxed and efficient.',
    estimatedTime: 20,
    disciplines: ['Metcon'],
    bodyFocus: ['Core'],
    format: 'For Time',
    levels: ['Intermediate'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['3 mins easy skipping', '15 sit-ups', '30 single-unders'],
      },
      {
        name: 'For Time',
        instructions: '50-40-30-20-10. Double-unders and sit-ups.',
        highlightInstructions: 'rest as needed.',
        movements: ['Double-Unders', 'Sit-ups'],
      },
    ],
    equipment: ['skipping rope'],
  },
  {
    id: 'f_34',
    title: "Grace (C&J's)",
    description:
      'Power, speed, and composure under fatigue. Every rep should be snappy.',
    estimatedTime: 10,
    disciplines: ['Metcon', 'Olympic Lifting'],
    bodyFocus: ['Upper Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '2 mins easy row / cardio of choice',
              'Build to C&J working weight in singles',
            ],
          },
          {
            name: 'For Time',
            instructions:
              '30 clean & jerks (61/43kg). Scale so you can cycle fast singles or small sets.',
            highlightInstructions:
              'This is a fast workout, so cycles should be snappy.',
            movements: ['30 Clean & Jerks'],
          },
        ],
      },
      {
        scale: 'RX+',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '2 mins easy row / cardio of choice',
              'Build to C&J working weight in singles',
            ],
          },
          {
            name: 'For Time',
            instructions:
              '30 clean & jerks (80/52.5kg suggested). Scale so you can cycle fast singles or small sets.',
            highlightInstructions:
              'This is a heavy version of a fast workout, so dont blow out.',
            movements: ['30 Clean & Jerks'],
          },
        ],
      },
    ],
    equipment: ['barbell'],
  },
  {
    id: 'f_35',
    title: 'Karen (Wall Balls)',
    description:
      'Simple on paper. Mentally battle in reality. Small sets from the start.',
    estimatedTime: 15,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['10 Air squats', '10 Burpees'],
      },
      {
        name: 'For Time',
        instructions:
          '150 wall balls. As fast as you can. The target is consistent set size and short rests.',
        highlightInstructions: 'Target: consistent set size and short rests.',
        movements: ['150 Wall Balls'],
      },
    ],
    equipment: ['medicine ball'],
  },
  {
    id: 'f_36',
    title: 'Jackie (Row, Thrusters, Pull-ups)',
    description:
      'Engine into grip and shoulders. Keep the row controlled and the thrusters smooth.',
    estimatedTime: 20,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Upper Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        movements: [
          '500m easy row',
          '2 x 10 thrusters (empty bar)',
          '2 x 5 pull-ups (or ring rows)',
        ],
      },
      {
        name: 'For Time',
        instructions:
          '1000m row, then 50 thrusters (20/15kg), then 30 pull-ups.',
        highlightInstructions:
          'Scale the thrusters to keep them unbroken or 2 sets max.',
        movements: ['1000m Row', '50 Thrusters', '30 Pull-ups'],
      },
    ],
    equipment: ['barbell', 'rower', 'pull-up bar'],
  },
  {
    id: 'f_37',
    title: 'Nancy (run, OH squats)',
    description:
      'Legs and lungs. The overhead squat demands patience and positioning.',
    estimatedTime: 30,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['800m Easy Run', '2 x 8 overhead squats (PVC/empty bar)'],
      },
      {
        name: '5 Rounds For Time',
        instructions:
          '15 OHS at 43/30kg suggested. 5 rounds for time, as fast as possible with minimal break, no scheduled rest.',
        highlightInstructions:
          'Scale the overhead squat to stay unbroken or 2 sets.',
        movements: ['400m Run', '15 Overhead Squats'],
      },
    ],
    equipment: ['barbell'],
  },
  {
    id: 'f_38',
    title: 'Diane (Deadlift, HSPU)',
    description:
      'Heavy hinge plus inverted pressing. Keep your back safe and your sets smart.',
    estimatedTime: 20,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Upper Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: ['Build to deadlift weight in singles'],
          },
          {
            name: '21-15-9 For Time',
            instructions:
              'Deadlift 102/70kg suggested. Scale both movements to keep form.',
            movements: ['Deadlifts', 'Handstand Push-ups'],
          },
        ],
      },
      {
        scale: 'No Gymnastics',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: ['Build to deadlift weight in singles'],
          },
          {
            name: '21-15-9 For Time',
            instructions:
              'Deadlift 102/70kg suggested. Scale both movements to keep form.',
            movements: ['Deadlifts', 'Push-ups'],
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: ['Build to deadlift weight in singles'],
          },
          {
            name: '21-15-9 For Time',
            instructions:
              'Deadlift 60/40kg suggested. Scale both movements to keep form.',
            movements: ['Deadlifts', 'Push-ups'],
          },
        ],
      },
    ],
    equipment: ['barbell'],
  },
  {
    id: 'f_39',
    title: 'Isabel (Snatch)',
    description:
      'Speed under a bar. Your best score is the fastest safe cycling you can manage.',
    estimatedTime: 10,
    disciplines: ['Metcon', 'Olympic Lifting'],
    bodyFocus: ['Upper Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['Build to snatch WORKING weight in singles'],
      },
      {
        name: 'For Time',
        instructions:
          '30 snatches (61/43kg suggested). Scale to fast singles. The target is consistent set size and short rests.',
        highlightInstructions: 'Target: consistent set size and short rests.',
        movements: ['30 Snatches'],
      },
    ],
    equipment: ['barbell'],
  },
  {
    id: 'f_40',
    title: 'Elizabeth (Row, Clean, Dip)',
    description:
      'Fast rounds. Clean technique, stable shoulders, and short rests.',
    estimatedTime: 15,
    disciplines: ['Metcon', 'Gymnastics', 'Olympic Lifting'],
    bodyFocus: ['Upper Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['Build to clean weight in singles'],
      },
      {
        name: '21-15-9 For Time',
        instructions:
          'Cleans at 61/43kg suggested. Scale dips to maintain quality reps. 21-15-9 for time, as fast as possible with minimal break, no scheduled rest.',
        highlightInstructions: 'Consistent set size and short rests.',
        movements: ['Squat Cleans', 'Ring Dips'],
      },
    ],
    equipment: ['barbell', 'rower', 'pull-up bar', 'box'],
  },
  {
    id: 'f_41',
    title: 'Angie (Pull-ups, Push-ups, Sit-ups, Squats)',
    description:
      'A simple bodyweight chipper. Stay disciplined with sets so you don’t crater.',
    estimatedTime: 40,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'Chipper',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '3 mins easy cardio',
          '5 pull-ups',
          '10 push-ups',
          '10 sit-ups',
          '10 squats',
        ],
      },
      {
        name: 'For Time',
        instructions:
          '100 pull-ups, 100 push-ups, 100 sit-ups, 100 air squats. 5 Rounds for time, as fast as possible with minimal break, no scheduled rest.',
        highlightInstructions: 'Consistent set size and short rests.',
        movements: [
          '100 Pull-ups',
          '100 Push-ups',
          '100 Sit-ups',
          '100 Air Squats',
        ],
      },
    ],
    equipment: ['pull-up bar'],
  },
  {
    id: 'f_42',
    title: 'Barbara (Sit-ups, Push-ups, Pull-ups, Squats)',
    description:
      'High output rounds with enforced rest. Sprint the work, then recover with intent.',
    estimatedTime: 35,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'Intervals',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['10 sit-ups', '8 push-ups', '6 pull-ups', '10 squats'],
      },
      {
        name: '5 Rounds For Time',
        instructions:
          '5 rounds for time, as fast as possible with minimal break, no scheduled rest. Complete each round for time. Rest exactly 3 mins between rounds.',
        highlightInstructions: 'Rest exactly 3 mins between rounds.',
        movements: [
          '20 Pull-ups',
          '30 Push-ups',
          '40 Sit-ups',
          '50 Air Squats',
        ],
      },
    ],
    equipment: ['pull-up bar'],
  },
  {
    id: 'f_43',
    title: 'Chelsea (Pull-ups, Push-ups, Squats)',
    description:
      'A 30-minute EMOM. Keep moving, never sprint the early minutes.',
    estimatedTime: 40,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'EMOM',
    levels: ['Intermediate'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '2 mins easy cardio',
          '5 pull-ups',
          '10 push-ups',
          '15 squats',
        ],
      },
      {
        name: 'EMOM 30',
        instructions:
          'Every minute for 30 mins: 5 pull-ups, 10 push-ups, 15 squats. EMOM 30, as fast as possible with minimal break, no scheduled rest, rest in remaining time of the minute (if any).',
        highlightInstructions: 'Rest in remaining time of the minute (if any).',
        movements: ['5 Pull-ups', '10 Push-ups', '15 Air Squats'],
      },
    ],
    equipment: ['pull-up bar'],
  },
  {
    id: 'f_44',
    title: 'Fight Gone Bad (Classic)',
    description:
      'A points-style benchmark. Output matters, but transitions matter more.',
    estimatedTime: 30,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'Intervals',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '800m easy row',
          '10 wall balls, 8 push press, 10 box step-ups',
        ],
      },
      {
        name: '3 Rounds',
        instructions:
          '1 min each station, then move to the next station. 3 rounds for time, as fast as possible with no scheduled rest.',
        highlightInstructions: 'total reps + calories row = score',
        movements: [
          'Wall Balls',
          'Sumo Deadlift High Pull',
          'Box Jumps',
          'Push Press',
          'Calories Row',
        ],
      },
    ],
    equipment: ['barbell', 'medicine ball', 'box', 'rower'],
  },
  {
    id: 'f_45',
    title: 'The Chief (Power Cleans + Bodyweight Movements)',
    description:
      'Short windows, high pace. The only goal is consistent output across sets.',
    estimatedTime: 25,
    disciplines: ['Metcon', 'Olympic Lifting'],
    bodyFocus: ['Full Body'],
    format: 'AMRAP',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: true,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '500m row',
          'Build: light power cleans + push press + front squats',
        ],
      },
      {
        name: '5 rounds of 3 minute AMRAPs',
        instructions:
          '5 rounds of a 3 minute AMRAP, rest 1 minute between rounds. Score = total rounds across all cycles.',
        highlightInstructions:
          'Rest 1 minute between rounds. Score = total rounds.',
        movements: ['3 Power Cleans', '6 Push-ups', '9 Air Squats'],
      },
    ],
    equipment: ['barbell', 'rower'],
  },
  {
    id: 'f_46',
    title: 'DT (Deadlifts + Olympic lifts)',
    description:
      'Grip and barbell cycling. Break early to keep the bar moving.',
    estimatedTime: 25,
    disciplines: ['Metcon', 'Olympic Lifting'],
    bodyFocus: ['Full Body'],
    format: 'Chipper',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '2 mins easy cardio',
              'Build to barbell weight in singles',
            ],
          },
          {
            name: '5 Rounds For Time',
            highlightInstructions: '(70m/47.5f)kg',
            instructions:
              '5 Rounds for time, as fast as possible with minimal break, no scheduled rest.',
            movements: ['12 Deadlifts', '9 Hang Power Cleans', '6 Push Jerks'],
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '2 mins easy cardio',
              'Build to barbell weight in singles',
            ],
          },
          {
            name: '5 Rounds For Time',
            instructions:
              '5 Rounds for time, as fast as possible with minimal break, no scheduled rest.',
            highlightInstructions: '(50m/35f)kg',
            movements: ['8 Deadlifts', '6 Hang Power Cleans', '3 Push Jerks'],
          },
        ],
      },
    ],
    equipment: ['barbell'],
  },
  {
    id: 'f_47',
    title: 'Kelly (Run, Box Jumps, Wall balls)',
    description:
      'Longer benchmark with consistent rounds. Smooth transitions win.',
    estimatedTime: 45,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: true,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '400m easy run',
          '2 rounds: 10 wall balls, 10 box step-ups',
        ],
      },
      {
        name: '5 Rounds For Time',
        instructions:
          '5 Rounds for time, as fast as possible with minimal break, no scheduled rest. 400m run, 30 box jumps, 30 wall balls.',
        highlightInstructions: 'Consistent set size and short rests.',
        movements: ['400m Run', '30 Box Jumps', '30 Wall Balls'],
      },
    ],
    equipment: ['box', 'medicine ball'],
  },
  {
    id: 'f_48',
    title: 'Lynne (Bench press, Pull-ups)',
    description:
      'Max reps under fatigue. Keep strict form, track total reps honestly.',
    estimatedTime: 35,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Upper Body'],
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: false,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '500m row/cardio of choice',
          '10 light bench press',
          '6 easy pull-ups (or ring rows)',
        ],
      },
      {
        name: '5 Rounds (Not For Time)',
        instructions:
          '5 Rounds for time, as fast as possible with minimal break, no scheduled rest. Bench press bodyweight (or challenging load) max reps, then pull-ups max reps. Rest as needed.',
        highlightInstructions: 'Consistent set size and short rests.',
        movements: ['10 Bench Press (max reps)', '6 Pull-ups (max reps)'],
      },
    ],
    equipment: ['barbell', 'pull-up bar'],
  },
  {
    id: 'f_49',
    title: 'Kalsu - Thruster Burpees',
    description:
      'A brutal thruster benchmark. Every minute you pay the burpee tax.',
    estimatedTime: 30,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: true,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '500m row/cardio of choice',
          '8 thrusters (empty bar)',
          '5 burpees',
        ],
      },
      {
        name: 'For Time',
        instructions:
          '5 Rounds for time, as fast as possible with minimal break, no scheduled rest. 100 thrusters. At the start of every minute: 5 burpees. Then continue thrusters with remaining time.',
        highlightInstructions: 'Consistent set size and short rests.',
        movements: ['100 Thrusters', 'Burpees (5 every minute)'],
      },
    ],
    equipment: ['barbell'],
  },
  {
    id: 'p_03',
    title: 'Metabolic Stress: Row/Thruster',
    description:
      "A 'couplet' designed to maximise lactate production. This will burn.",
    estimatedTime: 20,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    isPremium: true,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: ['2 mins easy cardio', '15 Thrusters (Empty Bar)'],
      },
      {
        name: '21-15-9',
        instructions:
          'Go unbroken on the thrusters if possible. Sprint the 9 cal row.',
        movements: ['Calories Row', 'Thrusters (43m/30f)kg'],
      },
    ],
    equipment: ['barbell', 'rower'],
  },
  {
    id: 'p_07',
    title: 'Murph',
    description:
      'The gold standard of endurance. No partitioning means finishing all reps of one movement before the next.',
    estimatedTime: 60,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: true,
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            movements: ['800m Jog, 20 Air Squats, 10 Pushups'],
          },
          {
            name: 'For Time',
            instructions:
              'Complete in order: 1 Mile Run, then all Pullups, then all Pushups, then all Squats, then 1 Mile Run.',
            highlightInstructions: '20lb Vest',
            movements: [
              '1 Mile Run',
              '100 Pullups',
              '200 Pushups',
              '300 Air Squats',
              '1 Mile Run',
            ],
          },
        ],
      },
      {
        scale: '5 Round',
        blocks: [
          {
            name: 'Warmup',
            movements: ['800m Jog, 20 Air Squats, 10 Pushups'],
          },
          {
            name: 'Buy In',
            instructions: '1 mile run as your buy in',
            movements: ['1 Mile Run'],
          },
          {
            name: '5 rounds',
            instructions: '5 rounds of the following.',
            highlightInstructions: 'Rest as needed.',
            movements: ['20 Pullups', '40 Pushups', '60 Air Squats'],
          },
          {
            name: 'Cash-out',
            instructions: '1 mile run to finish',
            movements: ['1 Mile Run'],
          },
        ],
      },
      {
        scale: '10 Round',
        blocks: [
          {
            name: 'Warmup',
            movements: ['800m Jog, 20 Air Squats, 10 Pushups'],
          },
          {
            name: 'Buy In',
            instructions: '1 mile run as your buy in',
            movements: ['1 Mile Run'],
          },
          {
            name: '10 rounds',
            instructions: '10 rounds of the following.',
            highlightInstructions: 'Rest as needed.',
            movements: ['10 Pullups', '20 Pushups', '30 Air Squats'],
          },
          {
            name: 'Cash-out',
            instructions: '1 mile run to finish',
            movements: ['1 Mile Run'],
          },
        ],
      },
      {
        scale: '20 Round',
        blocks: [
          {
            name: 'Warmup',
            movements: ['800m Jog, 20 Air Squats, 10 Pushups'],
          },
          {
            name: 'Buy In',
            instructions: '1 mile run as your buy in',
            movements: ['1 Mile Run'],
          },
          {
            name: '20 rounds',
            instructions: '20 rounds of the following.',
            highlightInstructions: 'Rest as needed.',
            movements: ['5 Pullups', '10 Pushups', '15 Air Squats'],
          },
          {
            name: 'Cash-out',
            instructions: '1 mile run to finish',
            movements: ['1 Mile Run'],
          },
        ],
      },
    ],
    equipment: ['pull-up bar'],
  },
  {
    id: 'p_14',
    title: 'The 100 Club',
    description:
      'High-volume plyometrics and metabolic demand. Stay efficient on the box step-down.',
    estimatedTime: 25,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    partner: 'option',
    isPremium: true,
    blocks: [
      {
        scale: 'Individual',
        blocks: [
          {
            name: 'Warmup',
            movements: ['20 Step-ups, 10 Burpees'],
          },
          {
            name: 'WOD',
            instructions:
              '4 rounds totalling 100 reps of each movement with a descending rep scheme. Rest only as needed to keep moving.',
            highlightInstructions: 'Rep Range: 40, 30, 20, 10',
            movements: ['Burpee Box Jumps', 'Wall Balls'],
          },
        ],
      },
      {
        scale: 'Partner',
        blocks: [
          {
            name: 'Warmup',
            movements: ['20 Step-ups, 10 Burpees'],
          },
          {
            name: 'WOD',
            instructions:
              '4 rounds totalling 100 reps of each movement with a descending rep scheme. Split between the team in a tag team style approach. Rest while your partner works. This should feel fast.',
            highlightInstructions: 'Rep Range: 40, 30, 20, 10',
            movements: ['Burpee Box Jumps', 'Wall Balls'],
          },
        ],
      },
    ],
    equipment: ['box', 'medicine ball'],
  },
  {
    id: 'p_18',
    title: 'Press From Hell',
    description:
      'A descending ladder that gets kinder with every round, but your lungs will not notice. Devil press and box step ups paired together from 10 down to 1. The reps shrink, the suffering does not. Use the swing of the dumbbells to drive the press overhead and do not fight the movement.',
    estimatedTime: 30,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'Ladder',
    levels: ['Advanced'],
    isPremium: true,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '2 Rounds: 10 DB Snatches, 5 Burpees',
          '10 Box Step Ups at easy pace',
          'Rest 90s before starting',
        ],
      },
      {
        name: 'For Time: Descending Ladder',
        instructions:
          'Complete all devil press reps then all box step up reps before moving to the next round. No scheduled rest. Record your total time. Swing the dumbbells, do not muscle press them.',
        highlightInstructions:
          'Record your total time. Try to reduce rest to a minimum.',
        movements: [
          'Round 1: 10 Devil Press, 20 Box Step Ups',
          'Round 2: 9 Devil Press, 18 Box Step Ups',
          'Round 3: 8 Devil Press, 16 Box Step Ups',
          'Round 4: 7 Devil Press, 14 Box Step Ups',
          'Round 5: 6 Devil Press, 12 Box Step Ups',
          'Round 6: 5 Devil Press, 10 Box Step Ups',
          'Round 7: 4 Devil Press, 8 Box Step Ups',
          'Round 8: 3 Devil Press, 6 Box Step Ups',
          'Round 9: 2 Devil Press, 4 Box Step Ups',
          'Round 10: 1 Devil Press, 2 Box Step Ups',
        ],
      },
    ],
    equipment: ['dumbbell', 'box'],
  },
  {
    id: 'p_26',
    title: 'Eva',
    description:
      'A high-volume benchmark. Long rounds, constant grip demand, and a steady run pace.',
    estimatedTime: 55,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    partner: 'option',
    isPremium: true,
    blocks: [
      {
        scale: 'Individual',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '2 mins easy run',
              '2 rounds: 10 KB swings (light), 6 pull-ups (easy)',
            ],
          },
          {
            name: '5 Rounds For Time',
            instructions: 'Keep the run smooth and the swings powerful.',
            highlightInstructions: 'Break pull-ups before you fail reps.',
            movements: ['800m Run', '30 KB Swings', '30 Pull-ups'],
          },
        ],
      },
      {
        scale: 'Partner',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '2 mins easy run',
              '2 rounds: 10 KB swings (light), 6 pull-ups (easy)',
            ],
          },
          {
            name: '5 Rounds For Time',
            instructions: 'Keep the run smooth and the swings powerful.',
            highlightInstructions:
              'Share the run, split the KB swings, Synchro pull-ups.',
            movements: ['800m Run', '30 KB Swings', '20 Pull-ups'],
          },
        ],
      },
    ],
    equipment: ['kettlebell', 'pull-up bar'],
  },
  {
    id: 'p_27',
    title: 'King Kong',
    description:
      'A heavy classic. Only for athletes with solid technique and strict standards.',
    estimatedTime: 20,
    disciplines: ['Metcon', 'Gymnastics', 'Olympic Lifting'],
    bodyFocus: ['Upper Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: true,
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '2 mins cardio',
              'Build to moderate heavy deadlift + squat clean',
            ],
          },
          {
            name: '3 Rounds For Time',
            instructions: 'Scale loads to keep reps safe and clean.',
            movements: [
              '1 Deadlift (heavy)',
              '2 Muscle-ups',
              '3 Squat Cleans (heavy)',
              '4 Handstand Push-ups',
            ],
          },
        ],
      },
      {
        scale: 'No Gymnastics',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '2 mins cardio',
              'Build to moderate heavy deadlift + squat clean',
            ],
          },
          {
            name: '3 Rounds For Time',
            instructions: 'Scale loads to keep reps safe and clean.',
            movements: [
              '1 Deadlift (heavy)',
              '2 Muscle-ups',
              '3 Squat Cleans (heavy)',
              '4 Push-ups',
            ],
          },
        ],
      },
    ],
    equipment: ['barbell', 'pull-up bar'],
  },
  {
    id: 'p_28',
    title: 'Nate (Muscle-ups + HSPU + KB)',
    description:
      'A 20-minute AMRAP that rewards efficient gymnastics and a strong hinge.',
    estimatedTime: 30,
    disciplines: ['Metcon', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'AMRAP',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: true,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '8 mins easy cardio',
          'Skill: 5 mins muscle-up practice (or strict pull-up + dip)',
        ],
      },
      {
        name: '20 Min AMRAP',
        instructions: 'Score = rounds + reps. Stay efficient on transitions.',
        movements: ['2 Muscle-ups', '4 Handstand Push-ups', '8 KB Swings'],
      },
    ],
    equipment: ['kettlebell', 'pull-up bar'],
  },
  {
    id: 'p_29',
    title: 'Randy (Power Snatch)',
    description:
      'A fast barbell benchmark. Crisp reps only. Grip and lungs will be tested.',
    estimatedTime: 20,
    disciplines: ['Metcon', 'Olympic Lifting'],
    bodyFocus: ['Upper Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: true,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        movements: ['2 mins easy cardio', 'Build: power snatch working weight'],
      },
      {
        name: 'For Time',
        instructions:
          '75 power snatches (34/25kg suggested). Scale to safe cycling.',
        movements: ['75 Power Snatches'],
      },
    ],
    equipment: ['barbell'],
  },
  {
    id: 'p_30',
    title: 'Amanda (Muscle-ups + Snatch)',
    description:
      'A sharp classic: high-skill and fast reps. Scale to maintain standards.',
    estimatedTime: 20,
    disciplines: ['Metcon', 'Gymnastics', 'Olympic Lifting'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Advanced'],
    collections: ['CrossFit Benchmarks'],
    isPremium: true,
    blocks: [
      {
        name: 'Warmup',
        mobilityFlow: 'r_15',
        highlightInstructions: 'Into:',
        movements: [
          '2 mins easy cardio',
          'Build: snatch working weight',
          'Skill: muscle-up practice (or strict pull-up + dip)',
        ],
      },
      {
        name: '9-7-5 For Time',
        instructions:
          'Muscle-ups + snatches (heavy). Scale both to keep reps safe.',
        highlightInstructions:
          '9 reps each the first round, 7 reps each the second round...',
        movements: ['Muscle-ups', 'Snatches'],
      },
    ],
    equipment: ['barbell', 'pull-up bar'],
  },
  {
    id: 'f_72',
    title: 'The Fixus Games 1',
    description:
      'A long chipper from CrossFit Fixus in Middleton. Four 1km runs broken up by wall balls, kettlebell swings, box step overs and dumbbell thrusters. Partner or individual — 40 minute cap.',
    estimatedTime: 40,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'Chipper',
    levels: ['Intermediate', 'Advanced'],
    partner: 'only',
    isPremium: false,
    collab: {
      image: require('@/assets/images/collabs/crossfit_fIxus.jpg'),
      name: 'CrossFit Fixus',
      description:
        'At CrossFit Fixus, we believe fitness should be both challenging and enjoyable. Our community-driven workouts make hard work feel like play, helping you build strength, confidence, and lasting friendships.',
      link: 'https://www.crossfit-fixus.com/',
      linkCopy: 'Visit the CrossFit Fixus website',
      bgColor: '#1E1E1E',
      inColabWithColor: '#1b8890',
      nameColor: '#F29300',
      descriptionColor: '#FFFFFF',
      linkAndBorderColor: '#F29300',
    },
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '400m easy jog',
              '2 rounds: 5 wall balls, 5 kettlebell swings, 5 box step overs, 5 dumbbell thrusters',
            ],
          },
          {
            name: 'For Time (40:00 Cap)',
            instructions:
              'Partner or individual. Work straight through the chipper. Pace the runs so you can still attack the stations. Score is total time, or reps completed if you hit the 40 minute cap.',
            highlightInstructions: 'Partner or individual. 40 minute cap.',
            movements: [
              '1km Run',
              '50 Wall Balls',
              '1km Run',
              '50 Kettlebell Swings (24/16kg)',
              '1km Run',
              '50 Box Step Overs (24"/20")',
              '1km Run',
              '50 Dumbbell Thrusters (2×15/10kg)',
            ],
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            mobilityFlow: 'r_15',
            highlightInstructions: 'Into:',
            movements: [
              '400m easy jog or 500m easy bike',
              '2 rounds: 8 wall balls, 8 kettlebell swings, 6 box step overs, 6 dumbbell thrusters',
            ],
          },
          {
            name: 'For Time (40:00 Cap)',
            instructions:
              'Partner or individual. Swap each 1km run for 1000m bike or 500m run, drop every station to 30 reps, and reduce the loads. Score is total time, or reps completed if you hit the 40 minute cap.',
            highlightInstructions:
              '1000m bike or 500m run. 30 reps. Reduce weight.',
            movements: [
              '1000m Bike or 500m Run',
              '30 Wall Balls',
              '1000m Bike or 500m Run',
              '30 Kettlebell Swings (reduce weight)',
              '1000m Bike or 500m Run',
              '30 Box Step Overs',
              '1000m Bike or 500m Run',
              '30 Dumbbell Thrusters (reduce weight)',
            ],
          },
        ],
      },
    ],
    equipment: ['medicine ball', 'kettlebell', 'box', 'dumbbell', 'bike'],
  },
  {
    id: 'td_004',
    title: 'Fast Hips',
    description:
      'Light, fast and technical. A clean technique EMOM sharpens your positions without beating up the legs, then a three-round mixed-modal WOD gets you moving like an athlete. Speed over load all session.',
    estimatedTime: 60,
    disciplines: ['Metcon', 'Olympic Lifting', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Intermediate', 'Advanced'],
    equipment: [
      'barbell',
      'dumbbell',
      'box',
      'pull-up bar',
      'kettlebell',
      'rower',
    ],
    isPremium: true,
    logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
    timerConfig: {
      v: 1,
      name: 'Fast Hips',
      source: { kind: 'standalone', workoutId: 'td_004' },
      type: 'FOR_TIME',
      config: { capSec: 18 * 60 },
    },
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Speed starts with positions. Move through the clean in pieces with an empty bar before adding any weight.',
            movements: [
              '3 mins easy row',
              '10 Inchworms',
              '10 Jumping Squats (soft landings)',
              'Empty Bar Clean Drills: 5 Muscle Cleans, 5 Front Squats, 5 Hang Power Cleans',
            ],
          },
          {
            name: 'Strength: Clean Technique EMOM 12',
            loadExerciseId: 64,
            instructions:
              'Every minute on the minute for 12 minutes. Stay at {{60-70}} of your estimated power clean 1RM (RPE 6). Every rep should be fast and crisp. If the bar slows down or the catch gets messy, take weight off.',
            highlightInstructions:
              'Light and fast. This is practice, not testing.',
            movements: [
              {
                name: 'Each minute',
                value: '1 Hang Power Clean + 1 Power Clean + 1 Front Squat',
                note: 'Hang from just above the knee. Elbows fast in the catch.',
              },
            ],
          },
          {
            name: 'WOD: 3 Rounds For Time',
            instructions:
              'Three rounds for time, 18 minute cap. Push the run, stay smooth on the box and the bar.',
            highlightInstructions: 'Score: total time · Cap 18 mins',
            movements: [
              '400m Run',
              {
                name: 'Alternating Dumbbell Snatch',
                value: '16',
                note: '22.5/15kg.',
              },
              {
                name: 'Box Jump Overs',
                value: '12',
                note: '60/50cm. Step down is fine.',
              },
              '9 Toes to Bar',
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_FULL,
          {
            name: 'Additional Work',
            optional: true,
            instructions:
              'Optional. 3 rounds, rest 45s between rounds. Core and shoulder stability.',
            highlightInstructions: '3 Rounds · Optional',
            movements: [
              {
                name: 'Single Arm Kettlebell Front Rack Carry',
                value: '20m each side',
              },
              {
                name: 'Single Arm Kettlebell Strict Press',
                value: '8 each side',
              },
              '30s Hollow Rock',
            ],
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Speed starts with positions. Move through the clean in pieces with an empty bar before adding any weight.',
            movements: [
              '3 mins easy row',
              '10 Inchworms',
              '10 Jumping Squats (soft landings)',
              'Empty Bar Clean Drills: 5 Muscle Cleans, 5 Front Squats, 5 Hang Power Cleans',
            ],
          },
          {
            name: 'Strength: Clean Technique EMOM 12',
            instructions:
              'Every minute on the minute for 12 minutes. Use a light barbell or a pair of dumbbells. Every rep fast and crisp. If you are new to the clean, stay with the dumbbell option.',
            highlightInstructions:
              'Light and fast. This is practice, not testing.',
            movements: [
              {
                name: 'Each minute',
                value: '2 Hang Power Cleans + 1 Front Squat',
                note: 'Barbell, or 2 dumbbells.',
              },
            ],
          },
          {
            name: 'WOD: 3 Rounds For Time',
            instructions:
              'Three rounds for time, 18 minute cap. Smooth and steady.',
            highlightInstructions: 'Score: total time · Cap 18 mins',
            movements: [
              '300m Run',
              {
                name: 'Alternating Dumbbell Snatch',
                value: '12',
                note: '15/10kg.',
              },
              { name: 'Box Step Overs', value: '12', note: '50/40cm.' },
              '9 Hanging Knee Raises',
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_FULL,
          {
            name: 'Additional Work',
            optional: true,
            instructions:
              'Optional. 3 rounds, rest 45s between rounds. Core and shoulder stability.',
            highlightInstructions: '3 Rounds · Optional',
            movements: [
              {
                name: 'Single Arm Kettlebell Front Rack Carry',
                value: '20m each side',
              },
              {
                name: 'Single Arm Kettlebell Strict Press',
                value: '8 each side',
              },
              '30s Hollow Rock',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'td_006',
    title: 'Long Road',
    description:
      'Long and hybrid. Loaded carries replace the barbell, then a big chipper of rowing, kettlebells, sandbags, burpees and a run to finish. Break it into chunks early and keep moving.',
    estimatedTime: 60,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'Chipper',
    levels: ['Intermediate', 'Advanced'],
    equipment: ['rower', 'kettlebell', 'sandbag', 'dumbbell'],
    isPremium: true,
    logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
    timerConfig: {
      v: 1,
      name: 'Long Road',
      source: { kind: 'standalone', workoutId: 'td_006' },
      type: 'FOR_TIME',
      config: { capSec: 30 * 60 },
    },
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Two easy rounds, then a few practice reps of every movement in the chipper.',
            movements: [
              '2 Rounds: 250m Row, 10 Air Squats, 10 Push-ups, 10 Kettlebell Deadlifts',
              'Practice: 3 Sandbag to Shoulder each side, 5 Kettlebell Swings',
            ],
          },
          {
            name: 'Strength: Loaded Carries',
            instructions:
              '4 rounds, rest 60s between rounds. Heavy enough that the carries are a real effort, controlled enough that you never drop the load.',
            highlightInstructions: '4 Rounds · No barbell today',
            movements: [
              {
                name: 'Sandbag Bear Hug Carry',
                value: '40m',
                note: '70/50kg. No sandbag? Heavy kettlebell or dumbbell goblet carry.',
              },
              {
                name: 'Overhead Plate Walk',
                value: '20m',
                note: '20/15kg plate, arms locked.',
              },
              '30s Side Plank each side',
            ],
          },
          {
            name: 'WOD: Chipper For Time',
            instructions:
              'Work through the list in order, 30 minute cap. Split the big numbers into sets from the start, for example 5 x 10 swings, and keep the rests short.',
            highlightInstructions: 'Score: total time · Cap 30 mins',
            movements: [
              '1000m Row',
              {
                name: 'Kettlebell Swings',
                value: '50',
                note: '24/16kg, Russian (eye level).',
              },
              { type: 'divider' },
              {
                name: 'Sandbag to Shoulder',
                value: '20',
                note: '50/30kg. No sandbag? 20 Dumbbell Clean to Shoulder.',
              },
              '30 Burpees',
              { type: 'divider' },
              '800m Run',
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_FULL,
          {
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
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Two easy rounds, then a few practice reps of every movement in the chipper.',
            movements: [
              '2 Rounds: 250m Row, 10 Air Squats, 10 Push-ups, 10 Kettlebell Deadlifts',
              'Practice: 3 Sandbag to Shoulder each side, 5 Kettlebell Swings',
            ],
          },
          {
            name: 'Strength: Loaded Carries',
            instructions:
              '4 rounds, rest 60s between rounds. Choose a load you can carry the full distance without stopping.',
            highlightInstructions: '4 Rounds · No barbell today',
            movements: [
              {
                name: 'Sandbag Bear Hug Carry',
                value: '40m',
                note: '40/30kg. No sandbag? Kettlebell or dumbbell goblet carry.',
              },
              {
                name: 'Overhead Plate Walk',
                value: '20m',
                note: '10/5kg plate, arms locked.',
              },
              '20s Side Plank each side',
            ],
          },
          {
            name: 'WOD: Chipper For Time',
            instructions:
              'Work through the list in order, 30 minute cap. Small sets, short rests.',
            highlightInstructions: 'Score: total time · Cap 30 mins',
            movements: [
              '800m Row',
              {
                name: 'Kettlebell Swings',
                value: '40',
                note: '16/12kg, Russian (eye level).',
              },
              { type: 'divider' },
              {
                name: 'Sandbag to Shoulder',
                value: '15',
                note: '30/20kg. No sandbag? 15 Dumbbell Clean to Shoulder.',
              },
              {
                name: 'Burpees',
                value: '20',
                note: 'Step back and step up if needed.',
              },
              { type: 'divider' },
              '600m Run',
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_FULL,
          {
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
          },
        ],
      },
    ],
  },
  {
    id: 'td_009',
    title: 'Long Haul',
    description:
      'A big hybrid engine session. Heavy rows and chin-ups to build the upper back, then four long rounds of running, ski, sled pull and sandbag lunges. Pace it like a race you want to finish strong.',
    estimatedTime: 60,
    disciplines: ['Metcon', 'Conditioning', 'Gymnastics'],
    bodyFocus: ['Full Body'],
    format: 'For Time',
    levels: ['Intermediate', 'Advanced'],
    equipment: [
      'barbell',
      'pull-up bar',
      'ski erg',
      'sled',
      'sandbag',
      'bands',
    ],
    isPremium: true,
    logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
    timerConfig: {
      v: 1,
      name: 'Long Haul',
      source: { kind: 'standalone', workoutId: 'td_009' },
      type: 'FOR_TIME',
      config: { capSec: 35 * 60 },
    },
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'A long session ahead. Ease into the running and get the upper back ready for the pulling work.',
            movements: [
              '400m easy jog',
              '10 Leg Swings each direction each side',
              '10 Band Pull-Aparts',
              '10 Scapular Pull-ups',
              '250m easy ski erg or row',
            ],
          },
          {
            name: 'Strength: Pendlay Row + Chin-up Superset',
            instructions:
              '5 sets. Rows straight into chin-ups, then rest 90s. Every row starts from the floor with a flat back. Every chin-up starts from a dead hang.',
            highlightInstructions: '5 Sets · Rest 90s after each superset',
            movements: [
              {
                name: 'Pendlay Row',
                value: '6 @ RPE 7–8',
                note: 'Bar returns to the floor every rep. Explode up, control down.',
              },
              {
                name: 'Chin-ups',
                value: '5–6',
                note: 'Palms facing you. 3s lower on every rep.',
              },
            ],
          },
          {
            name: 'WOD: 4 Rounds For Time',
            instructions:
              'Four rounds for time, 35 minute cap. This is long. Start slower than you think you need to and try to hold the same split every round.',
            highlightInstructions: 'Score: total time · Cap 35 mins',
            movements: [
              '800m Run',
              { name: 'Ski Erg', value: '250m', note: 'No ski erg? 300m row.' },
              {
                name: 'Sled Pull',
                value: '20m',
                note: 'Hand over hand with a rope, or walk backwards with a harness. No sled? 15 Heavy Kettlebell Bent-Over Rows.',
              },
              {
                name: 'Sandbag Walking Lunges',
                value: '20 steps',
                note: '20/10kg on the shoulders. No sandbag? Dumbbell front rack lunges.',
              },
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_FULL,
          {
            name: 'Additional Work',
            optional: true,
            instructions:
              'Optional. 3 rounds, rest 45s between rounds. Biceps and grip for pulling under fatigue.',
            highlightInstructions: '3 Rounds · Optional',
            movements: [
              { name: 'Dumbbell Hammer Curls', value: '12' },
              { name: 'Dead Hang', value: '30s' },
              '15 Reverse Flyes',
            ],
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'A long session ahead. Ease into the running and get the upper back ready for the pulling work.',
            movements: [
              '400m easy jog',
              '10 Leg Swings each direction each side',
              '10 Band Pull-Aparts',
              '10 Scapular Pull-ups',
              '250m easy ski erg or row',
            ],
          },
          {
            name: 'Strength: Row + Pull-up Superset',
            instructions:
              '5 sets. Rows straight into the pull-up option, then rest 90s. Full range on every rep.',
            highlightInstructions: '5 Sets · Rest 90s after each superset',
            movements: [
              {
                name: 'Dumbbell Bent-Over Row',
                value: '10 @ RPE 7',
                note: 'Two dumbbells. Squeeze at the top.',
              },
              {
                name: 'Ring Rows or Banded Chin-ups',
                value: '8',
                note: 'Walk your feet forward on ring rows to make them harder.',
              },
            ],
          },
          {
            name: 'WOD: 4 Rounds For Time',
            instructions:
              'Four rounds for time, 35 minute cap. Even pacing. Walking is fine, stopping is not.',
            highlightInstructions: 'Score: total time · Cap 35 mins',
            movements: [
              '600m Run',
              { name: 'Ski Erg', value: '200m', note: 'No ski erg? 250m row.' },
              {
                name: 'Sled Pull',
                value: '15m',
                note: 'Light load. No sled? 12 Kettlebell Bent-Over Rows.',
              },
              {
                name: 'Walking Lunges',
                value: '16 steps',
                note: 'Bodyweight, or a 10kg sandbag.',
              },
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_FULL,
          {
            name: 'Additional Work',
            optional: true,
            instructions:
              'Optional. 3 rounds, rest 45s between rounds. Biceps and grip for pulling under fatigue.',
            highlightInstructions: '3 Rounds · Optional',
            movements: [
              { name: 'Dumbbell Hammer Curls', value: '12' },
              { name: 'Dead Hang', value: '30s' },
              '15 Reverse Flyes',
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'td_010',
    title: 'Stacked',
    description:
      'Five sets of five on the bench press, all at the same weight. Smooth bar path, same touch point, every rep. Then a chipper that keeps the upper body busy without asking for more heavy pressing.',
    estimatedTime: 60,
    disciplines: ['Strength', 'Gymnastics'],
    bodyFocus: ['Upper Body'],
    format: 'Chipper',
    levels: ['Intermediate', 'Advanced'],
    equipment: [
      'barbell',
      'rower',
      'pull-up bar',
      'dumbbell',
      'medicine ball',
      'skipping rope',
      'bands',
    ],
    isPremium: true,
    logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
    timerConfig: {
      v: 1,
      name: 'Stacked',
      source: { kind: 'standalone', workoutId: 'td_010' },
      type: 'FOR_TIME',
      config: { capSec: 20 * 60 },
    },
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Open the chest and wake up the upper back before pressing. Set your shoulder blades back and down on every rep.',
            movements: [
              '3 mins easy row',
              '15 Band Pull-Aparts',
              '10 Scapular Push-ups',
              '10 Banded External Rotations each side',
              '2 x 10 Empty Bar Bench Press',
            ],
          },
          {
            name: 'Strength: Bench Press 5x5',
            loadExerciseId: 1,
            instructions:
              'Warm up to your working weight in 3–4 sets, then complete 5 sets of 5 at the same weight. RPE 7 on set 1, RPE 8 by set 5. Touch the chest, pause briefly, press. Use a spotter or safeties. Rest 2–3 mins between sets. Record your working weight in your notes.',
            highlightInstructions: '5 x 5 · Always use a spotter or safeties',
            movements: [
              { type: 'divider', note: 'Warm-up sets · based on 1RM' },
              '8 @ {{40}}',
              '5 @ {{55}}',
              '3 @ {{65}}',
              '2 @ {{70}}',
              {
                name: 'Working sets',
                value: '5 x 5 @ {{72-78}}',
                note: 'RPE 7 on set 1, RPE 8 by set 5.',
              },
            ],
          },
          {
            name: 'WOD: Chipper For Time',
            instructions:
              'Work through the list in order, 20 minute cap. Break the toes to bar and push press into small sets early so you never hit failure.',
            highlightInstructions: 'Score: total time · Cap 20 mins',
            movements: [
              '40 cal Row',
              '30 Toes to Bar',
              {
                name: 'Dumbbell Push Press',
                value: '20',
                note: '2 x 22.5/15kg.',
              },
              {
                name: 'Wall Balls',
                value: '30',
                note: '9/6kg to a 3m/2.7m target.',
              },
              {
                name: 'Double Unders',
                value: '60',
                note: 'No rope skills yet? 120 single unders.',
              },
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_UPPER,
          {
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
              {
                name: 'Face Pulls',
                value: '15',
                note: 'Cable or band. Elbows high.',
              },
            ],
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Open the chest and wake up the upper back before pressing. Set your shoulder blades back and down on every rep.',
            movements: [
              '3 mins easy row',
              '15 Band Pull-Aparts',
              '10 Scapular Push-ups',
              '10 Banded External Rotations each side',
              '2 x 10 Empty Bar Bench Press',
            ],
          },
          {
            name: 'Strength: Bench Press 4x8',
            instructions:
              'Warm up to your working weight, then complete 4 sets of 8 at the same weight, RPE 7. Barbell or dumbbells. Rest 2 mins between sets. Record your working weight in your notes.',
            highlightInstructions: '4 x 8 · Barbell or dumbbells',
            movements: [
              {
                name: 'Ramp sets',
                value: '10 / 8 / 5 reps',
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
              '30 cal Row',
              '20 Hanging Knee Raises',
              {
                name: 'Dumbbell Push Press',
                value: '15',
                note: '2 x 12.5/7.5kg.',
              },
              {
                name: 'Wall Balls',
                value: '20',
                note: '6/4kg to a 2.7m/2.5m target.',
              },
              '80 Single Unders',
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_UPPER,
          {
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
              {
                name: 'Face Pulls',
                value: '15',
                note: 'Cable or band. Elbows high.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'td_012',
    title: 'Dead Weight',
    description:
      'Five sets of five on the deadlift. Reset every rep, same set-up, same brace. Then take tired legs into three rounds of running, wall balls and box step-ups.',
    estimatedTime: 60,
    disciplines: ['Strength'],
    bodyFocus: ['Lower Body'],
    format: 'For Time',
    levels: ['Intermediate', 'Advanced'],
    equipment: [
      'barbell',
      'rower',
      'medicine ball',
      'box',
      'dumbbell',
      'kettlebell',
      'bands',
    ],
    isPremium: true,
    logSchema: { kind: 'duration', label: 'Total time', lowerIsBetter: true },
    timerConfig: {
      v: 1,
      name: 'Dead Weight',
      source: { kind: 'standalone', workoutId: 'td_012' },
      type: 'FOR_TIME',
      config: { capSec: 24 * 60 },
    },
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Wake up the hamstrings and glutes and practise your brace before you pull.',
            movements: [
              '3 mins easy row',
              '10 Banded Good Mornings',
              '10 Single Leg Glute Bridges each side',
              '10 Bird Dogs (5 each side)',
              '2 x 5 Light Romanian Deadlifts',
            ],
          },
          {
            name: 'Strength: Conventional Deadlift 5x5',
            loadExerciseId: 14,
            instructions:
              'Warm up to your working weight in 3–4 sets, then complete 5 sets of 5 at the same weight. Dead stop on the floor every rep, no touch and go. RPE 7 on set 1, RPE 8 by set 5. Rest 2–3 mins between sets. Record your working weight in your notes.',
            highlightInstructions: '5 x 5 · Dead stop every rep',
            movements: [
              { type: 'divider', note: 'Warm-up sets · based on 1RM' },
              '5 @ {{40}}',
              '3 @ {{55}}',
              '3 @ {{65}}',
              '2 @ {{70}}',
              {
                name: 'Working sets',
                value: '5 x 5 @ {{72-78}}',
                note: 'RPE 7 on set 1, RPE 8 by set 5.',
              },
            ],
          },
          {
            name: 'WOD: 3 Rounds For Time',
            instructions:
              'Three rounds for time, 24 minute cap. Your legs will be heavy. Stay tall on the run and keep the step-ups rhythmic.',
            highlightInstructions: 'Score: total time · Cap 24 mins',
            movements: [
              '600m Run',
              {
                name: 'Wall Balls',
                value: '20',
                note: '9/6kg to a 3m/2.7m target.',
              },
              {
                name: 'Dumbbell Box Step-ups',
                value: '16',
                note: '2 x 15/10kg, 50/40cm box. Alternate legs.',
              },
              '10 Burpees',
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_LOWER,
          {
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
              {
                name: 'Pallof Press',
                value: '10 each side',
                note: 'Cable or band.',
              },
            ],
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Wake up the hamstrings and glutes and practise your brace before you pull.',
            movements: [
              '3 mins easy row',
              '10 Banded Good Mornings',
              '10 Single Leg Glute Bridges each side',
              '10 Bird Dogs (5 each side)',
              '2 x 5 Light Romanian Deadlifts',
            ],
          },
          {
            name: 'Strength: Deadlift 4x8',
            instructions:
              'Warm up to your working weight, then complete 4 sets of 8 at the same weight, RPE 7. Reset every rep. Trap bar or kettlebell deadlifts are great options. Rest 2 mins between sets. Record your working weight in your notes.',
            highlightInstructions: '4 x 8 · Dead stop every rep',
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
            name: 'WOD: 3 Rounds For Time',
            instructions:
              'Three rounds for time, 24 minute cap. Steady and consistent.',
            highlightInstructions: 'Score: total time · Cap 24 mins',
            movements: [
              '400m Run',
              {
                name: 'Wall Balls',
                value: '15',
                note: '6/4kg to a 2.7m/2.5m target.',
              },
              {
                name: 'Box Step-ups',
                value: '16',
                note: 'Bodyweight, 40cm box. Alternate legs.',
              },
              {
                name: 'Burpees',
                value: '8',
                note: 'Step back and step up if needed.',
              },
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_LOWER,
          {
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
              {
                name: 'Pallof Press',
                value: '10 each side',
                note: 'Cable or band.',
              },
            ],
          },
        ],
      },
    ],
  },
  {
    id: 'td_013',
    title: 'Engine Room',
    description:
      'A kettlebell strength circuit, then a long 28 minute AMRAP of running, wall balls, swings and burpees. Big volume, no heavy barbell. Find a rhythm you can hold and stay in it.',
    estimatedTime: 60,
    disciplines: ['Metcon'],
    bodyFocus: ['Full Body'],
    format: 'AMRAP',
    levels: ['Intermediate', 'Advanced'],
    equipment: ['kettlebell', 'medicine ball', 'dumbbell'],
    isPremium: true,
    logSchema: {
      kind: 'amrap',
      timeCapMinutes: 28,
      roundsLabel: 'Rounds',
      extraRepsLabel: 'Extra reps',
    },
    timerConfig: {
      v: 1,
      name: 'Engine Room',
      source: { kind: 'standalone', workoutId: 'td_013' },
      type: 'AMRAP',
      config: { durationSec: 28 * 60 },
    },
    blocks: [
      {
        scale: 'RX',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Two easy rounds, then practice reps of the stations.',
            movements: [
              '2 Rounds: 200m Run, 10 Air Squats, 10 Push-ups, 5 Inchworms',
              'Practice: 5 Wall Balls, 5 Kettlebell Swings, 3 Burpees',
            ],
          },
          {
            name: 'Strength: Kettlebell Circuit',
            instructions:
              '4 rounds, rest 60s between rounds. Heavy enough that the last reps are hard, never sloppy.',
            highlightInstructions: '4 Rounds · No barbell today',
            movements: [
              {
                name: 'Double Kettlebell Front Rack Squat',
                value: '8',
                note: '2 x 24/16kg.',
              },
              {
                name: 'Double Kettlebell Row',
                value: '10',
                note: '2 x 24/16kg.',
              },
              '30s Hollow Hold',
            ],
          },
          {
            name: 'WOD: AMRAP 28',
            instructions:
              'As many rounds and reps as possible in 28 minutes. This is long. Treat the run as your recovery and keep the stations moving. Each round should take about the same time.',
            highlightInstructions: 'Score: rounds + reps',
            movements: [
              '400m Run',
              {
                name: 'Wall Balls',
                value: '20',
                note: '9/6kg to a 3m/2.7m target.',
              },
              {
                name: 'Kettlebell Swings',
                value: '20',
                note: '24/16kg, Russian (eye level).',
              },
              '10 Burpees',
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_FULL,
          {
            name: 'Additional Work',
            optional: true,
            instructions: 'Optional. 2 rounds, rest as needed.',
            highlightInstructions: '2 Rounds · Optional',
            movements: [
              '15 Band Pull-Aparts',
              '12 Dumbbell Curls',
              '20 Calf Raises',
            ],
          },
        ],
      },
      {
        scale: 'Scaled',
        blocks: [
          {
            name: 'Warmup',
            instructions:
              'Two easy rounds, then practice reps of the stations.',
            movements: [
              '2 Rounds: 200m Run, 10 Air Squats, 10 Push-ups, 5 Inchworms',
              'Practice: 5 Wall Balls, 5 Kettlebell Swings, 3 Burpees',
            ],
          },
          {
            name: 'Strength: Kettlebell Circuit',
            instructions:
              '4 rounds, rest 60s between rounds. Choose a load you can move with perfect form.',
            highlightInstructions: '4 Rounds · No barbell today',
            movements: [
              {
                name: 'Kettlebell Goblet Squat',
                value: '10',
                note: '16/12kg.',
              },
              {
                name: 'Single Arm Kettlebell Row',
                value: '10 each side',
                note: '16/12kg.',
              },
              '20s Hollow Hold',
            ],
          },
          {
            name: 'WOD: AMRAP 28',
            instructions:
              'As many rounds and reps as possible in 28 minutes. Steady pace, quality reps.',
            highlightInstructions: 'Score: rounds + reps',
            movements: [
              '300m Run',
              {
                name: 'Wall Balls',
                value: '15',
                note: '6/4kg to a 2.7m/2.5m target.',
              },
              {
                name: 'Kettlebell Swings',
                value: '15',
                note: '16/12kg, Russian (eye level).',
              },
              {
                name: 'Burpees',
                value: '8',
                note: 'Step back and step up if needed.',
              },
            ],
          },
          COOLDOWN_FLUSH,
          STRETCH_FULL,
          {
            name: 'Additional Work',
            optional: true,
            instructions: 'Optional. 2 rounds, rest as needed.',
            highlightInstructions: '2 Rounds · Optional',
            movements: [
              '15 Band Pull-Aparts',
              '12 Dumbbell Curls',
              '20 Calf Raises',
            ],
          },
        ],
      },
    ],
  },
];
