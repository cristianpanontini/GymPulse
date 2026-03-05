// User entity types

export type UserRole = 'USER' | 'ADMIN';
export type Sex = 'MALE' | 'FEMALE' | 'OTHER';
export type ExperienceLevel = 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
export type FitnessGoal = 'MUSCLE_GAIN' | 'FAT_LOSS' | 'RECOMPOSITION' | 'STRENGTH' | 'ENDURANCE';

export interface User {
  id: string;
  email: string;
  dni: string;
  role: UserRole;
  isActive: boolean;

  // Profile
  firstName: string | null;
  lastName: string | null;
  age: number | null;
  weight: number | null; // kg
  height: number | null; // cm
  sex: Sex | null;
  experienceLevel: ExperienceLevel | null;
  fitnessGoal: FitnessGoal | null;

  assignedRoutineId: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface UserProfile extends Omit<User, 'password'> {}

export interface UpdateProfileDto {
  firstName?: string;
  lastName?: string;
  age?: number;
  weight?: number;
  height?: number;
  sex?: Sex;
  experienceLevel?: ExperienceLevel;
  fitnessGoal?: FitnessGoal;
}
