// Routine entity types

export interface Routine {
  id: string;
  name: string;
  description: string | null;
  durationWeeks: number;
  createdBy: string;
  createdAt: string;
  updatedAt: string;
}

export interface RoutineExercise {
  id: string;
  routineId: string;
  exerciseId: string;
  sets: number;
  reps: number;
  restSeconds: number;
  dayOfWeek: number; // 1-7
  orderInDay: number;
  createdAt: string;
  updatedAt: string;
}

export interface RoutineWithExercises extends Routine {
  exercises: Array<RoutineExercise & {
    exercise: {
      id: string;
      name: string;
      description: string | null;
      muscleGroup: string;
      equipmentNeeded: string;
    };
  }>;
}

export interface CreateRoutineDto {
  name: string;
  description?: string;
  durationWeeks: number;
}

export interface AddExerciseToRoutineDto {
  exerciseId: string;
  sets: number;
  reps: number;
  restSeconds: number;
  dayOfWeek: number;
  orderInDay: number;
}
