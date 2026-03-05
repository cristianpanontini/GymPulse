// Exercise entity types

export type MuscleGroup =
  | 'CHEST'
  | 'BACK'
  | 'SHOULDERS'
  | 'BICEPS'
  | 'TRICEPS'
  | 'LEGS'
  | 'CORE'
  | 'GLUTES'
  | 'CARDIO'
  | 'FULL_BODY';

export interface Exercise {
  id: string;
  name: string;
  description: string | null;
  muscleGroup: MuscleGroup;
  equipmentNeeded: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateExerciseDto {
  name: string;
  description?: string;
  muscleGroup: MuscleGroup;
  equipmentNeeded: string;
}

export interface UpdateExerciseDto {
  name?: string;
  description?: string;
  muscleGroup?: MuscleGroup;
  equipmentNeeded?: string;
}
