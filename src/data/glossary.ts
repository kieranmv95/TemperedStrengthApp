import type { GlossaryTerm } from '@/src/types/brief';

export const glossary: GlossaryTerm[] = [
  {
    id: 'term_001',
    term: 'AMRAP',
    definition:
      "As Many Reps/Rounds As Possible. You keep going until the clock runs out or you physically can't do another rep. It's like a race against yourself.",
    category: 'Training',
  },
  {
    id: 'term_002',
    term: 'RPE',
    definition:
      "Rate of Perceived Exertion. A scale from 1-10 measuring how hard a set felt. RPE 10 means you couldn't have done one more rep even if your life depended on it.",
    category: 'Training',
  },
  {
    id: 'term_003',
    term: 'Superset',
    definition:
      'Two exercises done back-to-back with no rest between them. Like doing bicep curls immediately followed by tricep extensions. Your muscles hate it, but it saves time.',
    category: 'Training',
  },
  {
    id: 'term_004',
    term: 'PR / PB',
    definition:
      "Personal Record or Personal Best. The heaviest weight you've ever lifted or fastest time you've achieved. The whole point of training, really.",
    category: 'Training',
  },
  {
    id: 'term_005',
    term: 'Compound Movement',
    definition:
      'An exercise that uses multiple joints and muscle groups. Think squats, deadlifts, bench press. The big stuff that builds real strength.',
    category: 'Movements',
  },
  {
    id: 'term_006',
    term: 'Isolation Movement',
    definition:
      'An exercise targeting one specific muscle. Bicep curls, leg extensions, etc. Good for bodybuilding, less efficient for overall strength.',
    category: 'Movements',
  },
  {
    id: 'term_007',
    term: 'Hypertrophy',
    definition:
      "Muscle growth. When your muscles get bigger because you've been training them with enough volume and eating enough food. The 'gains' everyone talks about.",
    category: 'Training',
  },
  {
    id: 'term_008',
    term: 'Deload',
    definition:
      'A planned week of easier training to let your body recover. Not being lazy – being smart. Even machines need maintenance.',
    category: 'Training',
  },
  {
    id: 'term_009',
    term: 'Time Under Tension (TUT)',
    definition:
      'How long your muscles are working during a set. Slowing down the movement increases TUT, which can lead to more muscle growth.',
    category: 'Training',
  },
  {
    id: 'term_010',
    term: 'Eccentric',
    definition:
      "The lowering phase of a lift. When you're lowering the barbell to your chest in a bench press. Where a lot of muscle damage (the good kind) happens.",
    category: 'Movements',
  },
  {
    id: 'term_011',
    term: 'Concentric',
    definition:
      "The lifting phase of a movement. When you're pushing the bar away from your chest. The part where you're actively fighting gravity.",
    category: 'Movements',
  },
  {
    id: 'term_012',
    term: 'Macros',
    definition:
      'Short for macronutrients: protein, carbs, and fats. The three main types of nutrients your body needs in large amounts. Tracking them helps optimise your diet.',
    category: 'Nutrition',
  },
  {
    id: 'term_013',
    term: 'DOMS',
    definition:
      "Delayed Onset Muscle Soreness. That ache you feel 1-2 days after a hard workout. It means you worked hard, but it's not required for progress.",
    category: 'Training',
  },
  {
    id: 'term_014',
    term: 'Spotter',
    definition:
      "A training partner who stands ready to help if you fail a lift. Essential for heavy bench press and squats. Don't ego lift without one.",
    category: 'General',
  },
  {
    id: 'term_015',
    term: 'Failure',
    definition:
      "The point where you can't complete another rep with good form. Training to failure has its place, but it's not necessary for every set.",
    category: 'Training',
  },
  {
    id: 'term_016',
    term: 'ROM',
    definition:
      'Range of Motion. How far you move through an exercise. Full ROM usually means better muscle development and joint health.',
    category: 'Movements',
  },
  {
    id: 'term_017',
    term: 'Volume',
    definition:
      'Total amount of work done. Usually calculated as sets × reps × weight. More volume generally means more growth, up to a point.',
    category: 'Training',
  },
  {
    id: 'term_018',
    term: 'Intensity',
    definition:
      "How heavy the weight is relative to your max. 80% intensity means you're using 80% of your one-rep max. Not to be confused with 'how hard it feels.'",
    category: 'Training',
  },
  {
    id: 'term_019',
    term: 'Box',
    definition:
      "Three meanings. A CrossFit gym is often called a box, because many of them started as a plain room with kit. For example: 'I will be at the box in 10 minutes'. It is also the plyo box you jump onto in a box jump. It is also a box squat, where you sit back to a box and stand back up, often at a tempo such as 2/2/2/2: 2 seconds down, 2 seconds at the bottom, 2 seconds up, and 2 seconds at the top. The sentence tells you which one.",
    category: 'General',
  },
  {
    id: 'term_020',
    term: 'Reps',
    definition:
      "Repetitions. The number of times you perform an exercise. For example: 'I did 10 reps of squats'.",
    category: 'Training',
  },
  {
    id: 'term_021',
    term: 'Sets',
    definition:
      "A group of consecutive repetitions performed without rest. For example: '3 sets of 10 reps' means you do 10 reps, rest, do 10 more, rest, then do 10 more. Sets and reps together determine your total training volume.",
    category: 'Training',
  },
  {
    id: 'term_022',
    term: 'Pre-workout',
    definition:
      "Anything you take in the 15–30 minutes before training so you feel ready to work. Often a caffeine supplement, though a coffee and a banana count too. For example: 'I had a pre-workout before I started'.",
    category: 'Nutrition',
  },
  {
    id: 'term_023',
    term: 'Post-workout',
    definition:
      "The meal, shake, or supplement you have after training. Protein and carbohydrate here help recovery, and the useful window is a few hours, not a 30-minute deadline. For example: 'I had a shake, then a proper meal'.",
    category: 'Nutrition',
  },
  {
    id: 'term_024',
    term: 'WOD',
    definition:
      "WOD is a term used to describe a workout of the day. For example: 'I did a WOD today'. Usually a workout that is designed to be done in a certain time frame.",
    category: 'Training',
  },
  {
    id: 'term_025',
    term: 'EMOM',
    definition:
      "Every Minute On the Minute. You start a new set of reps at the top of every minute. Whatever time is left after finishing your reps is your rest. For example: '5 pull-ups EMOM for 10 minutes' means you do 5 pull-ups, rest for the remainder of the minute, then go again.",
    category: 'Training',
  },
  {
    id: 'term_026',
    term: 'For Time',
    definition:
      "A workout format where you complete a fixed amount of work as fast as possible. Your score is how long it took. For example: '5 rounds of 10 burpees and 10 squats for time' - the clock runs until you finish your last rep.",
    category: 'Training',
  },
  {
    id: 'term_027',
    term: 'Pump',
    definition:
      'The tight, full feeling in a muscle during or just after a set, from blood rushing into the tissue. It fades within an hour or so. A good pump feels satisfying, and it is not evidence that the muscle grew.',
    category: 'Training',
  },
  {
    id: 'term_028',
    term: 'Tabata',
    definition:
      'A Tabata workout is a highly efficient, 4-minute form of High-Intensity Interval Training (HIIT) featuring eight rounds of 20 seconds of all-out effort exercise, followed by just 10 seconds of rest, developed by Japanese scientist Izumi Tabata for athletes.',
    category: 'Training',
  },
  {
    id: 'term_029',
    term: 'HIIT',
    definition:
      'High-Intensity Interval Training. Short bursts of hard work alternated with easier recovery. Tabata is one specific kind of HIIT. A session might be 40 seconds of work and 20 seconds of rest, repeated for several rounds.',
    category: 'Training',
  },
  {
    id: 'term_030',
    term: 'Clips',
    definition:
      "Spring clips that lock plates onto a bar so they cannot slide off mid-set. Also called collars. Put them on for squats, bench, and anything overhead. For example: 'Clip the bar before you take it out of the rack'.",
    category: 'Equipment',
  },
  {
    id: 'term_031',
    term: 'Biscuit Plates',
    definition:
      "A tiny plate, usually 0.5kg, 1kg, or 2kg, used to add a small jump to the bar. Also called fractional plates or change plates. For example: 'I added a 0.5kg biscuit to each side of the squat'.",
    category: 'Equipment',
  },
  {
    id: 'term_032',
    term: '1RM',
    definition:
      "One Rep Max. The maximum weight you can lift for a single rep with good form. Used as a benchmark for measuring strength and calculating training loads. For example: 'Work up to 85% of your 1RM today' means use 85% of your best ever single rep weight.",
    category: 'Training',
  },
  {
    id: 'term_033',
    term: 'Progressive Overload',
    definition:
      'Gradually increasing the demand placed on your body over time - by adding weight, reps, sets, or reducing rest. The fundamental principle behind every training program. Without it, your body adapts and stops changing.',
    category: 'Training',
  },
  {
    id: 'term_034',
    term: 'Drop Set',
    definition:
      'A technique where you perform a set to failure, immediately reduce the weight, and keep going without rest. For example: bench press 10 reps at 80kg, immediately drop to 60kg and go again. Extends the set beyond normal failure to increase intensity and volume.',
    category: 'Training',
  },
  {
    id: 'term_035',
    term: 'Tempo',
    definition:
      'The speed at which you perform each phase of a lift, written as four numbers. For example: 3-1-2-0 means 3 seconds lowering, 1 second pause at the bottom, 2 seconds lifting, 0 seconds pause at the top. Controlling tempo increases time under tension and reduces the risk of injury.',
    category: 'Training',
  },
  {
    id: 'term_036',
    term: 'Rest Period',
    definition:
      'The time you take between sets to recover before your next effort. Shorter rests (30–60s) increase intensity and cardiovascular demand. Longer rests (2–3 minutes) allow more recovery for heavier compound lifts. Your program will usually specify a recommended rest time.',
    category: 'Training',
  },
  {
    id: 'term_037',
    term: 'Warm-up Set',
    definition:
      'A lighter set performed before your working sets to prepare your muscles, joints, and nervous system for heavier loads. For example: before a 100kg squat, you might do sets at 40kg, 60kg, and 80kg first. Warm-up sets reduce injury risk and improve performance on your main sets.',
    category: 'Training',
  },
  {
    id: 'term_038',
    term: 'Unilateral',
    definition:
      'Training one limb at a time. For example: single-leg Romanian deadlifts, Bulgarian split squats, single-arm dumbbell rows. Unilateral work exposes and corrects strength imbalances between sides that bilateral (both limbs) exercises can mask.',
    category: 'Movements',
  },
  {
    id: 'term_039',
    term: 'Posterior Chain',
    definition:
      'The group of muscles running along the back of your body - primarily the glutes, hamstrings, and spinal erectors. These muscles are responsible for hip extension, posture, and generating force in pulling and hinging movements like deadlifts and Romanian deadlifts.',
    category: 'Movements',
  },
  {
    id: 'term_040',
    term: 'Front Rack',
    definition:
      'The position where a barbell rests across the front of your shoulders, supported by your fingertips with elbows held high. Used in the Clean & Jerk and Front Squat. A correct front rack requires wrist and shoulder mobility - if your elbows drop, the bar rolls forward and the lift breaks down.',
    category: 'Movements',
  },
  {
    id: 'term_041',
    term: 'Triple Extension',
    definition:
      'The simultaneous extension of the ankles, knees, and hips to generate maximum upward force. The explosive core of Olympic lifts like the Clean and Snatch. Think of it as a full-body jump that launches the bar upward before you pull yourself underneath it.',
    category: 'Movements',
  },
  {
    id: 'term_042',
    term: 'Periodisation',
    definition:
      'The structured organisation of training across time into phases - each with a specific goal like building volume, increasing intensity, or peaking for a test. Prevents plateaus by systematically varying the stimulus. Most serious programs are periodised across weeks or months.',
    category: 'Training',
  },
  {
    id: 'term_043',
    term: 'Plateau',
    definition:
      'A point where your progress stalls despite continued training. Usually caused by the body adapting to the same stimulus. Overcome by changing variables like exercise selection, rep ranges, volume, or rest periods - which is why programs are designed to rotate these over time.',
    category: 'Training',
  },
  {
    id: 'term_044',
    term: 'RX / Scaled',
    definition:
      'RX means the workout as written: the load, reps, and movements on the board. Scaled is the same workout made lighter, shorter, or with an easier movement so you can finish in good positions. Scaling is how you train the session, not a lesser version of it.',
    category: 'Training',
  },
  {
    id: 'term_045',
    term: 'Metcon',
    definition:
      'Metabolic conditioning. The shorter, faster piece that raises your heart rate, often after the strength work. For example: a 12-minute AMRAP of rowing, burpees, and wall balls. The point is repeatable effort, not a max lift.',
    category: 'Training',
  },
  {
    id: 'term_046',
    term: 'Chipper',
    definition:
      "A for-time workout with a long list of movements you work through once, usually in big chunks. You 'chip away' at the list until it is done. For example: 50 pull-ups, 40 wall balls, 30 box jumps, 20 cleans, 10 burpees, done once, as fast as you can.",
    category: 'Training',
  },
  {
    id: 'term_047',
    term: 'Training Max',
    definition:
      'A working max used to set percentages, usually about 90% of your true one-rep max. Programs such as 5/3/1 calculate every set from it, so a bad day does not put you under a weight you cannot lift. It is a planning number, not a personal record.',
    category: 'Training',
  },
  {
    id: 'term_048',
    term: 'Working Set',
    definition:
      'A set that counts toward the session, done at the prescribed weight after you have warmed up. If the board says 5×5 at 100kg, those five sets are the working sets. The lighter sets before them are warm-up sets.',
    category: 'Training',
  },
  {
    id: 'term_049',
    term: 'Top Set / Back-off Set',
    definition:
      'The top set is the heaviest set of the session. Back-off sets are the lighter sets after it, used to add volume once the heavy work is done. A 5/3/1 day often finishes its top set as an AMRAP, then moves on.',
    category: 'Training',
  },
  {
    id: 'term_050',
    term: 'Training Split',
    definition:
      'How the week is divided between sessions. Common splits are push / pull / legs, upper / lower, full body, and a body-part split such as chest, back, and legs on separate days. The best split is the one you can repeat.',
    category: 'Training',
  },
  {
    id: 'term_051',
    term: 'Accessory',
    definition:
      'The smaller exercises after the main lift, used to build a weak point. Leg curls after squats, face pulls after bench, or extra pulling after deadlifts. They support the main lift. They do not replace it.',
    category: 'Training',
  },
  {
    id: 'term_052',
    term: 'Finisher',
    definition:
      'A short, hard block at the end of a session, once the main work is done. Often a circuit, an AMRAP, or a carry. It adds conditioning without taking over the session. Stop while your positions are still honest.',
    category: 'Training',
  },
  {
    id: 'term_053',
    term: 'Strict',
    definition:
      'A rep done with strength only, no swing, kip, or leg drive. A strict pull-up starts from a dead hang and finishes with the chin over the bar. A strict press moves the bar without a dip. Strict work is what makes the kipping versions safe.',
    category: 'Movements',
  },
  {
    id: 'term_054',
    term: 'Kipping',
    definition:
      'Using a hip and shoulder swing to help a pull-up, toes-to-bar, or muscle-up. The kip creates height so you can cycle reps in a workout. It is a skill of its own, and it needs a base of strict strength before you add volume.',
    category: 'Movements',
  },
  {
    id: 'term_055',
    term: 'Lockout',
    definition:
      'Finishing a rep with the joint fully extended. Arms straight overhead on a snatch or jerk, elbows locked on a press or muscle-up, hips and knees open on a deadlift. A rep without a lockout does not count.',
    category: 'Movements',
  },
  {
    id: 'term_056',
    term: 'Bracing',
    definition:
      'Taking a breath into the belly and tightening the trunk before a heavy rep, so the spine stays still while the legs and hips work. You brace before a squat, deadlift, or heavy press. A belt gives you something to brace against. It does not brace for you.',
    category: 'Movements',
  },
  {
    id: 'term_057',
    term: 'Hip Hinge',
    definition:
      'Pushing the hips back while the spine stays long, then standing by driving the hips forward. Deadlifts, Romanian deadlifts, and kettlebell swings are hinges. If the knees shoot forward and the back rounds, it has turned into a squat.',
    category: 'Movements',
  },
  {
    id: 'term_058',
    term: 'Hook Grip',
    definition:
      'Wrapping the thumb around the bar and then the fingers over the thumb. It keeps the bar from rolling out of the hands in a snatch or clean. It feels unpleasant at first. Chalk helps, and the discomfort fades as the grip gets used to it.',
    category: 'Movements',
  },
  {
    id: 'term_059',
    term: 'Bilateral',
    definition:
      'Training both limbs at the same time. A back squat, conventional deadlift, and barbell bench press are bilateral. Useful for moving heavy loads. Pair it with unilateral work so a stronger side cannot quietly do the whole lift.',
    category: 'Movements',
  },
  {
    id: 'term_060',
    term: 'Negative',
    definition:
      'The lowering phase trained on its own, usually slower than you could lift the weight. Jumping to the top of a pull-up and lowering for three seconds is a negative. It is the eccentric used as the exercise, and it is a way to build strength you do not have yet on the way up.',
    category: 'Movements',
  },
  {
    id: 'term_061',
    term: 'Plyometric',
    definition:
      'A jump or other explosive landing, such as a box jump or broad jump. You produce force quickly, then absorb it. Land quietly, stand up tall, and reset before the next rep. Stepping down from a high box saves the legs when the workout is long.',
    category: 'Movements',
  },
  {
    id: 'term_062',
    term: 'Bail',
    definition:
      'Missing a lift on purpose and getting out of the way. Dump a missed front squat forward, or push a missed jerk away and step back. Fighting a rep that is already gone is how people get hurt. Collars on, and space around the bar, make a bail safe.',
    category: 'Movements',
  },
  {
    id: 'term_063',
    term: 'Creatine',
    definition:
      'A supplement stored in muscle and used for short, hard efforts such as heavy sets and sprints. About 3–5g a day, taken consistently, is the useful dose. Timing matters less than taking it every day. Drink water with it. It is one of the few supplements with strong evidence behind it.',
    category: 'Nutrition',
  },
  {
    id: 'term_064',
    term: 'Protein',
    definition:
      'The macronutrient that repairs and builds muscle. A practical target while training is about 1.6–2.2g per kilogram of body weight each day, spread across meals. A palm-sized portion of meat, fish, eggs, dairy, or a solid plant source at each meal gets most people there.',
    category: 'Nutrition',
  },
  {
    id: 'term_065',
    term: 'Calorie Deficit / Surplus',
    definition:
      'A deficit means eating less energy than you burn, which is what reduces body weight. A surplus means eating more than you burn, which is what supports gaining muscle. Training decides what the weight change is made of. Intake decides the direction.',
    category: 'Nutrition',
  },
  {
    id: 'term_066',
    term: 'Active Recovery',
    definition:
      'Easy movement on a day off from hard training: a walk, a light cycle, or a mobility flow. It gets blood moving without adding another session you have to recover from. Passive rest, by contrast, is a day you simply do not train.',
    category: 'Training',
  },
  {
    id: 'term_067',
    term: 'Mobility',
    definition:
      'How far a joint can move while you still control it. Ankle, hip, and shoulder mobility decide whether a squat, overhead squat, or front rack is available. Flexibility is passive range. Mobility is that range when you are the one moving it.',
    category: 'Training',
  },
  {
    id: 'term_068',
    term: 'Olympic Bar',
    definition:
      "The standard barbell in a lifting gym. A men's bar weighs 20kg before any plates go on. A women's bar weighs 15kg and has a slightly narrower shaft. Count the bar when you add up a lift. The plates are not the whole weight.",
    category: 'Equipment',
  },
  {
    id: 'term_069',
    term: 'Bumper Plates',
    definition:
      'Rubber-coated plates that are safe to drop from overhead. Use them for snatches, cleans, and jerks, and anywhere the bar might leave your hands. Iron plates belong on lifts you lower with control, not on lifts you drop.',
    category: 'Equipment',
  },
  {
    id: 'term_070',
    term: 'Collars',
    definition:
      "The clips that lock plates onto the bar. Skill notes that say 'collars on' mean this. Without them, a tipped bar sheds weight to one side. Put a collar on each end before the first working set.",
    category: 'Equipment',
  },
  {
    id: 'term_071',
    term: 'Safeties',
    definition:
      'The bars or pins in a rack, set just under the bottom of a squat or bench, so a missed rep has somewhere to land. Set them so you can fail without the bar pinning you, and high enough that you do not hit them on a good rep.',
    category: 'Equipment',
  },
  {
    id: 'term_072',
    term: 'Lifting Belt',
    definition:
      'A stiff belt worn around the belly on heavy squats, pulls, and presses. You brace your trunk against it to hold a stronger position. It does not protect a back you have not braced. Most warm-up sets do not need one.',
    category: 'Equipment',
  },
  {
    id: 'term_073',
    term: 'Straps',
    definition:
      'Wrist straps that wrap the bar so grip lasts longer on heavy pulls such as deadlifts and rows. Use them when the back and hips are the point and the hands are the limiter. Wrist wraps are different: they support the wrist on a press, and they do not hold the bar for you.',
    category: 'Equipment',
  },
  {
    id: 'term_074',
    term: 'Chalk',
    definition:
      'Magnesium carbonate rubbed on the hands so the bar does not slip, especially for hook grip, pull-ups, and heavy pulls. Ask the gym before you use it. Some rooms allow a chalk ball and ban loose chalk.',
    category: 'Equipment',
  },
  {
    id: 'term_075',
    term: 'Work In',
    definition:
      "Sharing a rack, bench, or platform by taking turns between sets. Ask before you load their bar: 'Mind if I work in?' Then swap while the other person rests. Change the weight back when you leave their set.",
    category: 'General',
  },
  {
    id: 'term_076',
    term: 'Re-rack',
    definition:
      'Putting plates, bars, and dumbbells back where they came from before you leave the station. Strip the bar, return the plates to the right pegs, and leave the bench empty. The next person should find the kit as you found it.',
    category: 'General',
  },
  {
    id: 'term_077',
    term: 'Open Gym',
    definition:
      'Floor time outside a coached class, when you run your own session. You pick the rack, follow your program, and share equipment. Class time belongs to the class. Open gym is where a written program actually gets done.',
    category: 'General',
  },
  {
    id: 'term_078',
    term: 'Ego Lifting',
    definition:
      'Choosing a weight to look strong rather than one you can move with good positions. The usual signs are a squat that is a few inches high, a bench that needs a bounce off the chest, or a deadlift that rounds hard off the floor. The load on the bar only counts if the rep does.',
    category: 'Training',
  },
];
