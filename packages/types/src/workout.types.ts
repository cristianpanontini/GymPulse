// Workout entity types

export type WorkoutStatus = 'IN_PROGRESS' | 'COMPLETED' | 'ABANDONED';

export interface WorkoutSession {
  id: string;
  userId: string;
  routineId: string;
  startedAt: string;
  completedAt: string | null;
  status: WorkoutStatus;
  notes: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface WorkoutSet {
  id: string;
  sessionId: string;
  exerciseId: string;
  weightKg: number;
  repsCompleted: number;
  setNumber: number;
  effortLevel: number | null; // 1-10 RPE
  createdAt: string;
}

export interface WorkoutSessionWithSets extends WorkoutSession {
  sets: Array<WorkoutSet & {
    exercise: {
      id: string;
      name: string;
      muscleGroup: string;
    };
  }>;
}

export interface StartSessionDto {
  routineId: string;
  notes?: string;
}

export interface LogSetDto {
  exerciseId: string;
  weightKg: number;
  repsCompleted: number;
  setNumber: number;
  effortLevel?: number;
}

export interface UpdateSessionDto {
  notes?: string;
  status?: 'COMPLETED' | 'ABANDONED';
}
