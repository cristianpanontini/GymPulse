import { PrismaClient, MuscleGroup } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Seeding database...');

  // Create admin user
  const hashedPassword = await bcrypt.hash('admin123', 10);

  const admin = await prisma.user.upsert({
    where: { email: 'admin@gymtracker.com' },
    update: {},
    create: {
      email: 'admin@gymtracker.com',
      password: hashedPassword,
      dni: '00000000',
      role: 'ADMIN',
      firstName: 'Admin',
      lastName: 'User',
      isActive: true,
    },
  });

  console.log('✅ Admin user created:', admin.email);

  // Seed exercises
  const exercises: Array<{ name: string; muscleGroup: MuscleGroup; equipmentNeeded: string; description: string }> = [
    // Chest
    { name: 'Barbell Bench Press', muscleGroup: MuscleGroup.CHEST, equipmentNeeded: 'barbell', description: 'Lie on bench, lower barbell to chest, press up' },
    { name: 'Incline Dumbbell Press', muscleGroup: MuscleGroup.CHEST, equipmentNeeded: 'dumbbells', description: 'Incline bench press with dumbbells' },
    { name: 'Dumbbell Flyes', muscleGroup: MuscleGroup.CHEST, equipmentNeeded: 'dumbbells', description: 'Chest fly motion with dumbbells' },
    { name: 'Push-ups', muscleGroup: MuscleGroup.CHEST, equipmentNeeded: 'bodyweight', description: 'Standard push-up exercise' },
    { name: 'Cable Crossover', muscleGroup: MuscleGroup.CHEST, equipmentNeeded: 'cables', description: 'Cable chest crossover' },

    // Back
    { name: 'Barbell Row', muscleGroup: MuscleGroup.BACK, equipmentNeeded: 'barbell', description: 'Bent-over row with barbell' },
    { name: 'Pull-ups', muscleGroup: MuscleGroup.BACK, equipmentNeeded: 'bodyweight', description: 'Pull-up on bar' },
    { name: 'Deadlift', muscleGroup: MuscleGroup.BACK, equipmentNeeded: 'barbell', description: 'Standard deadlift from floor' },
    { name: 'Lat Pulldown', muscleGroup: MuscleGroup.BACK, equipmentNeeded: 'machine', description: 'Lat pulldown machine' },
    { name: 'Dumbbell Row', muscleGroup: MuscleGroup.BACK, equipmentNeeded: 'dumbbells', description: 'Single arm dumbbell row' },
    { name: 'Seated Cable Row', muscleGroup: MuscleGroup.BACK, equipmentNeeded: 'cables', description: 'Seated cable row' },
    { name: 'T-Bar Row', muscleGroup: MuscleGroup.BACK, equipmentNeeded: 'barbell', description: 'T-bar row exercise' },

    // Shoulders
    { name: 'Overhead Press', muscleGroup: MuscleGroup.SHOULDERS, equipmentNeeded: 'barbell', description: 'Standing or seated overhead press' },
    { name: 'Dumbbell Shoulder Press', muscleGroup: MuscleGroup.SHOULDERS, equipmentNeeded: 'dumbbells', description: 'Seated dumbbell shoulder press' },
    { name: 'Lateral Raises', muscleGroup: MuscleGroup.SHOULDERS, equipmentNeeded: 'dumbbells', description: 'Side lateral raises' },
    { name: 'Front Raises', muscleGroup: MuscleGroup.SHOULDERS, equipmentNeeded: 'dumbbells', description: 'Front dumbbell raises' },
    { name: 'Face Pulls', muscleGroup: MuscleGroup.SHOULDERS, equipmentNeeded: 'cables', description: 'Cable face pulls for rear delts' },

    // Arms - Biceps
    { name: 'Barbell Curl', muscleGroup: MuscleGroup.BICEPS, equipmentNeeded: 'barbell', description: 'Standing barbell bicep curl' },
    { name: 'Dumbbell Curl', muscleGroup: MuscleGroup.BICEPS, equipmentNeeded: 'dumbbells', description: 'Alternating dumbbell curls' },
    { name: 'Hammer Curl', muscleGroup: MuscleGroup.BICEPS, equipmentNeeded: 'dumbbells', description: 'Hammer grip dumbbell curl' },
    { name: 'Cable Curl', muscleGroup: MuscleGroup.BICEPS, equipmentNeeded: 'cables', description: 'Cable bicep curl' },
    { name: 'Preacher Curl', muscleGroup: MuscleGroup.BICEPS, equipmentNeeded: 'barbell', description: 'Preacher bench curl' },

    // Arms - Triceps
    { name: 'Tricep Dips', muscleGroup: MuscleGroup.TRICEPS, equipmentNeeded: 'bodyweight', description: 'Parallel bar dips' },
    { name: 'Skull Crushers', muscleGroup: MuscleGroup.TRICEPS, equipmentNeeded: 'barbell', description: 'Lying tricep extension' },
    { name: 'Tricep Pushdown', muscleGroup: MuscleGroup.TRICEPS, equipmentNeeded: 'cables', description: 'Cable tricep pushdown' },
    { name: 'Overhead Tricep Extension', muscleGroup: MuscleGroup.TRICEPS, equipmentNeeded: 'dumbbells', description: 'Overhead dumbbell extension' },
    { name: 'Close-Grip Bench Press', muscleGroup: MuscleGroup.TRICEPS, equipmentNeeded: 'barbell', description: 'Bench press with narrow grip' },

    // Legs
    { name: 'Barbell Squat', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'barbell', description: 'Back squat with barbell' },
    { name: 'Front Squat', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'barbell', description: 'Front rack squat' },
    { name: 'Leg Press', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'machine', description: 'Leg press machine' },
    { name: 'Romanian Deadlift', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'barbell', description: 'RDL for hamstrings' },
    { name: 'Leg Curl', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'machine', description: 'Hamstring curl machine' },
    { name: 'Leg Extension', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'machine', description: 'Quad extension machine' },
    { name: 'Walking Lunges', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'dumbbells', description: 'Walking lunges with dumbbells' },
    { name: 'Bulgarian Split Squat', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'dumbbells', description: 'Rear foot elevated split squat' },
    { name: 'Calf Raises', muscleGroup: MuscleGroup.LEGS, equipmentNeeded: 'machine', description: 'Standing or seated calf raises' },

    // Glutes
    { name: 'Hip Thrust', muscleGroup: MuscleGroup.GLUTES, equipmentNeeded: 'barbell', description: 'Barbell hip thrust' },
    { name: 'Glute Bridge', muscleGroup: MuscleGroup.GLUTES, equipmentNeeded: 'bodyweight', description: 'Bodyweight glute bridge' },
    { name: 'Cable Kickbacks', muscleGroup: MuscleGroup.GLUTES, equipmentNeeded: 'cables', description: 'Cable glute kickback' },

    // Core
    { name: 'Plank', muscleGroup: MuscleGroup.CORE, equipmentNeeded: 'bodyweight', description: 'Front plank hold' },
    { name: 'Crunches', muscleGroup: MuscleGroup.CORE, equipmentNeeded: 'bodyweight', description: 'Standard ab crunches' },
    { name: 'Russian Twists', muscleGroup: MuscleGroup.CORE, equipmentNeeded: 'bodyweight', description: 'Seated twisting motion' },
    { name: 'Hanging Leg Raises', muscleGroup: MuscleGroup.CORE, equipmentNeeded: 'bodyweight', description: 'Hanging knee or leg raises' },
    { name: 'Cable Woodchops', muscleGroup: MuscleGroup.CORE, equipmentNeeded: 'cables', description: 'Cable woodchop exercise' },
    { name: 'Ab Wheel Rollout', muscleGroup: MuscleGroup.CORE, equipmentNeeded: 'ab wheel', description: 'Ab wheel rollout' },

    // Cardio
    { name: 'Treadmill Running', muscleGroup: MuscleGroup.CARDIO, equipmentNeeded: 'treadmill', description: 'Running on treadmill' },
    { name: 'Cycling', muscleGroup: MuscleGroup.CARDIO, equipmentNeeded: 'bike', description: 'Stationary or outdoor cycling' },
    { name: 'Rowing Machine', muscleGroup: MuscleGroup.CARDIO, equipmentNeeded: 'rowing machine', description: 'Rowing for cardio' },
    { name: 'Jump Rope', muscleGroup: MuscleGroup.CARDIO, equipmentNeeded: 'jump rope', description: 'Skipping rope' },
    { name: 'Burpees', muscleGroup: MuscleGroup.CARDIO, equipmentNeeded: 'bodyweight', description: 'Full body burpee exercise' },
  ];

  let createdCount = 0;
  for (const exercise of exercises) {
    await prisma.exercise.upsert({
      where: { name: exercise.name },
      update: {},
      create: exercise,
    });
    createdCount++;
  }

  console.log(`✅ ${createdCount} exercises seeded`);
  console.log('🌱 Database seeding complete!');
}

main()
  .catch((e) => {
    console.error('❌ Seeding failed:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
