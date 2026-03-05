# Data Model: GymTracker MVP

**Date**: 2026-03-05
**Feature**: GymTracker MVP - Fitness Tracking Application
**Purpose**: Define database schema, entities, relationships, and data integrity rules

---

## Entity Relationship Diagram (Textual)

```
User (1) ──< assigned_routine >── (1) Routine
User (1) ──────< has >─────────── (N) WorkoutSession

Routine (1) ───< contains >────── (N) RoutineExercise
Exercise (1) ───< used_in >────── (N) RoutineExercise

WorkoutSession (1) ─< has >───── (N) WorkoutSet
Exercise (1) ────< logged_in >─── (N) WorkoutSet
```

**Key Relationships**:
- User → Routine: One-to-one (user has one active routine)
- User → WorkoutSession: One-to-many (user performs many workouts)
- Routine → RoutineExercise: One-to-many (routine contains many exercises)
- Exercise → RoutineExercise: One-to-many (exercise used in many routines)
- WorkoutSession → WorkoutSet: One-to-many (session contains many sets)
- Exercise → WorkoutSet: One-to-many (exercise logged in many sets)

---

## Prisma Schema

```prisma
// prisma/schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================================
// CORE ENTITIES
// ============================================================================

model User {
  id        String   @id @default(uuid())
  email     String   @unique
  password  String   // bcrypt hashed
  dni       String   @unique
  role      UserRole @default(USER)
  isActive  Boolean  @default(true)

  // Profile fields
  firstName       String?
  lastName        String?
  age             Int?
  weight          Float?  // in kg
  height          Float?  // in cm
  sex             Sex?
  experienceLevel ExperienceLevel?
  fitnessGoal     FitnessGoal?

  // Relationships
  assignedRoutine   Routine?        @relation("UserRoutine", fields: [assignedRoutineId], references: [id])
  assignedRoutineId String?
  workoutSessions   WorkoutSession[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([email])
  @@index([dni])
}

model Routine {
  id          String   @id @default(uuid())
  name        String
  description String?
  durationWeeks Int     // Duration of the routine in weeks

  // Relationships
  exercises     RoutineExercise[]
  assignedUsers User[]            @relation("UserRoutine")
  workoutSessions WorkoutSession[]

  createdBy   String  // Admin user ID who created this
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@index([name])
}

model Exercise {
  id              String   @id @default(uuid())
  name            String   @unique
  description     String?
  muscleGroup     MuscleGroup
  equipmentNeeded String   // e.g., "barbell", "dumbbells", "bodyweight"

  // Relationships
  routineExercises RoutineExercise[]
  workoutSets      WorkoutSet[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([name])
  @@index([muscleGroup])
}

model RoutineExercise {
  id         String @id @default(uuid())

  // References
  routine    Routine  @relation(fields: [routineId], references: [id], onDelete: Cascade)
  routineId  String
  exercise   Exercise @relation(fields: [exerciseId], references: [id])
  exerciseId String

  // Prescribed values
  sets        Int      // Number of sets prescribed
  reps        Int      // Number of reps prescribed
  restSeconds Int      // Rest period between sets in seconds
  dayOfWeek   Int      // 1-7 (Monday-Sunday)
  orderInDay  Int      // Order of exercise within that day

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([routineId])
  @@index([exerciseId])
  @@index([dayOfWeek])
}

model WorkoutSession {
  id          String   @id @default(uuid())

  // References
  user        User     @relation(fields: [userId], references: [id])
  userId      String
  routine     Routine  @relation(fields: [routineId], references: [id])
  routineId   String

  // Session data
  startedAt   DateTime
  completedAt DateTime?
  status      WorkoutStatus @default(IN_PROGRESS)
  notes       String?       // Optional notes for the session

  // Relationships
  sets        WorkoutSet[]

  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@index([userId])
  @@index([routineId])
  @@index([startedAt])
  @@index([status])
}

model WorkoutSet {
  id           String   @id @default(uuid())

  // References
  session      WorkoutSession @relation(fields: [sessionId], references: [id], onDelete: Cascade)
  sessionId    String
  exercise     Exercise       @relation(fields: [exerciseId], references: [id])
  exerciseId   String

  // Set data
  weightKg     Float    // Weight lifted in kilograms
  repsCompleted Int     // Number of reps completed
  setNumber    Int      // Which set number (1, 2, 3...)
  effortLevel  Int?     // Optional RPE (Rate of Perceived Exertion) 1-10

  createdAt DateTime @default(now())

  @@index([sessionId])
  @@index([exerciseId])
}

// ============================================================================
// ENUMS
// ============================================================================

enum UserRole {
  USER
  ADMIN
}

enum Sex {
  MALE
  FEMALE
  OTHER
}

enum ExperienceLevel {
  BEGINNER      // 0-6 months
  INTERMEDIATE  // 6 months - 2 years
  ADVANCED      // 2+ years
}

enum FitnessGoal {
  MUSCLE_GAIN
  FAT_LOSS
  RECOMPOSITION
  STRENGTH
  ENDURANCE
}

enum MuscleGroup {
  CHEST
  BACK
  SHOULDERS
  BICEPS
  TRICEPS
  LEGS
  CORE
  GLUTES
  CARDIO
  FULL_BODY
}

enum WorkoutStatus {
  IN_PROGRESS
  COMPLETED
  ABANDONED
}
```

---

## Entity Descriptions

### User

**Purpose**: Represents a person using the system (app user or admin).

**Fields**:
- `id`: Unique identifier (UUID)
- `email`: Login email (unique, indexed)
- `password`: bcrypt hashed password
- `dni`: Document number (unique, indexed)
- `role`: USER or ADMIN
- `isActive`: Account status (soft delete)
- `firstName`, `lastName`: Personal information
- `age`, `weight`, `height`, `sex`: Physical stats
- `experienceLevel`: Training experience
- `fitnessGoal`: Primary fitness objective
- `assignedRoutineId`: Currently active routine (nullable)

**Relationships**:
- Has one assigned `Routine` (optional)
- Has many `WorkoutSession` records

**Indexes**:
- `email` (unique, login lookups)
- `dni` (unique, registration validation)

**Validation Rules**:
- Email must be valid format
- Password must be >= 8 characters
- Weight > 0 if provided
- Height > 0 if provided
- Age >= 13 if provided

---

### Routine

**Purpose**: Represents a structured workout program created by admins.

**Fields**:
- `id`: Unique identifier (UUID)
- `name`: Routine name
- `description`: Optional description
- `durationWeeks`: How long the routine runs
- `createdBy`: Admin user ID who created it

**Relationships**:
- Has many `RoutineExercise` entries (exercises in this routine)
- Assigned to many `User` records
- Referenced by many `WorkoutSession` records

**Indexes**:
- `name` (search/filter)

**Validation Rules**:
- Name must be unique
- durationWeeks >= 1

---

### Exercise

**Purpose**: Represents a single exercise in the global library.

**Fields**:
- `id`: Unique identifier (UUID)
- `name`: Exercise name (unique)
- `description`: How to perform the exercise
- `muscleGroup`: Primary muscle targeted
- `equipmentNeeded`: Required equipment

**Relationships**:
- Used in many `RoutineExercise` entries
- Logged in many `WorkoutSet` entries

**Indexes**:
- `name` (unique, search)
- `muscleGroup` (filtering)

**Validation Rules**:
- Name must be unique
- muscleGroup must be valid enum value

**Seed Data** (examples):
```
- Barbell Bench Press (CHEST, barbell)
- Barbell Squat (LEGS, barbell)
- Deadlift (BACK, barbell)
- Overhead Press (SHOULDERS, barbell)
- Barbell Row (BACK, barbell)
- Pull-ups (BACK, bodyweight)
- Dumbbell Curl (BICEPS, dumbbells)
- Tricep Dips (TRICEPS, bodyweight)
... (50-100 common exercises)
```

---

### RoutineExercise

**Purpose**: Represents an exercise programmed within a specific routine with prescribed parameters.

**Fields**:
- `id`: Unique identifier (UUID)
- `routineId`: Parent routine
- `exerciseId`: Exercise being programmed
- `sets`: Number of sets to perform
- `reps`: Number of reps per set
- `restSeconds`: Rest between sets
- `dayOfWeek`: Which day (1=Monday, 7=Sunday)
- `orderInDay`: Exercise order within that day

**Relationships**:
- Belongs to one `Routine`
- References one `Exercise`

**Indexes**:
- `routineId` (fetch routine exercises)
- `exerciseId` (exercise usage tracking)
- `dayOfWeek` (daily routine queries)

**Validation Rules**:
- sets >= 1
- reps >= 1
- restSeconds >= 0
- dayOfWeek between 1-7
- orderInDay >= 1

**Delete Behavior**:
- CASCADE on routine deletion (if routine deleted, exercises are removed)
- RESTRICT on exercise deletion (cannot delete exercise used in routine)

---

### WorkoutSession

**Purpose**: Represents a single training session performed by a user.

**Fields**:
- `id`: Unique identifier (UUID)
- `userId`: User performing the workout
- `routineId`: Routine being followed
- `startedAt`: Session start timestamp
- `completedAt`: Session completion timestamp (nullable)
- `status`: IN_PROGRESS, COMPLETED, or ABANDONED
- `notes`: Optional session notes

**Relationships**:
- Belongs to one `User`
- References one `Routine`
- Has many `WorkoutSet` entries

**Indexes**:
- `userId` (user history queries)
- `routineId` (routine tracking)
- `startedAt` (chronological sorting)
- `status` (filter active sessions)

**Validation Rules**:
- startedAt must be in the past
- completedAt > startedAt if set
- status = COMPLETED only if completedAt is set

**State Transitions**:
```
IN_PROGRESS → COMPLETED (user finishes workout)
IN_PROGRESS → ABANDONED (user exits without finishing)
```

---

### WorkoutSet

**Purpose**: Represents a single set performed during a workout.

**Fields**:
- `id`: Unique identifier (UUID)
- `sessionId`: Parent workout session
- `exerciseId`: Exercise performed
- `weightKg`: Weight lifted (kg)
- `repsCompleted`: Reps performed
- `setNumber`: Set number (1, 2, 3...)
- `effortLevel`: Optional RPE (1-10)

**Relationships**:
- Belongs to one `WorkoutSession`
- References one `Exercise`

**Indexes**:
- `sessionId` (session details queries)
- `exerciseId` (exercise progress tracking)

**Validation Rules**:
- weightKg >= 0
- repsCompleted >= 1
- setNumber >= 1
- effortLevel between 1-10 if provided

**Delete Behavior**:
- CASCADE on session deletion (sets deleted with session)

---

## Data Integrity Rules

### Foreign Key Constraints

1. **User.assignedRoutineId → Routine.id**
   - ON DELETE: SET NULL (user routine unassigned if routine deleted)

2. **RoutineExercise.routineId → Routine.id**
   - ON DELETE: CASCADE (exercises removed if routine deleted)

3. **RoutineExercise.exerciseId → Exercise.id**
   - ON DELETE: RESTRICT (cannot delete exercise used in routine)

4. **WorkoutSession.userId → User.id**
   - ON DELETE: RESTRICT (cannot delete user with workout history)

5. **WorkoutSession.routineId → Routine.id**
   - ON DELETE: RESTRICT (cannot delete routine with workout history)

6. **WorkoutSet.sessionId → WorkoutSession.id**
   - ON DELETE: CASCADE (sets deleted with session)

7. **WorkoutSet.exerciseId → Exercise.id**
   - ON DELETE: RESTRICT (cannot delete exercise with logged sets)

### Unique Constraints

- `User.email` (unique)
- `User.dni` (unique)
- `Exercise.name` (unique)

### Check Constraints (enforced at application level)

- Weight, height, age must be positive
- Sets, reps, restSeconds must be positive
- dayOfWeek must be 1-7
- effortLevel must be 1-10 if provided
- completedAt must be after startedAt

---

## Migration Strategy

### Initial Migration

```bash
# Generate initial migration
pnpm prisma migrate dev --name init

# Apply migration
pnpm prisma migrate deploy
```

### Seed Database

```typescript
// prisma/seed.ts
import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();

async function main() {
  // Seed exercises
  await prisma.exercise.createMany({
    data: [
      { name: 'Barbell Bench Press', muscleGroup: 'CHEST', equipmentNeeded: 'barbell', description: '...' },
      { name: 'Barbell Squat', muscleGroup: 'LEGS', equipmentNeeded: 'barbell', description: '...' },
      // ... 50-100 more exercises
    ]
  });

  // Seed admin user
  await prisma.user.create({
    data: {
      email: 'admin@gymtracker.com',
      password: await bcrypt.hash('admin123', 10),
      dni: '00000000',
      role: 'ADMIN',
      firstName: 'Admin',
      lastName: 'User',
    }
  });
}

main();
```

---

## Performance Considerations

### Indexes

All foreign keys are automatically indexed by Prisma. Additional indexes:
- `User.email`, `User.dni` (authentication/registration)
- `Exercise.name`, `Exercise.muscleGroup` (filtering)
- `WorkoutSession.startedAt`, `WorkoutSession.status` (history queries)

### Query Optimization

**Frequent Queries**:
1. Fetch user's assigned routine with exercises for today
2. Fetch workout history for user
3. Fetch exercise progress over time
4. Fetch personal records per exercise

**Optimization Strategies**:
- Use `include` or `select` to fetch related data in single query
- Use pagination for history lists
- Add indexes on frequently filtered fields
- Consider caching routine data (rarely changes)

---

## Data Model Complete ✅

**Ready for**: API contract definition (contracts/) and implementation tasks generation (/speckit.tasks)
