import { IsString, IsOptional, IsNumber, IsPositive, Min, Max, IsEnum } from 'class-validator';
import { Sex, ExperienceLevel, FitnessGoal } from '@gymtracker/types';

export class UpdateProfileDto {
  @IsString()
  @IsOptional()
  firstName?: string;

  @IsString()
  @IsOptional()
  lastName?: string;

  @IsNumber()
  @IsPositive()
  @Min(13)
  @Max(100)
  @IsOptional()
  age?: number;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  weight?: number;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  height?: number;

  @IsEnum(Sex)
  @IsOptional()
  sex?: Sex;

  @IsEnum(ExperienceLevel)
  @IsOptional()
  experienceLevel?: ExperienceLevel;

  @IsEnum(FitnessGoal)
  @IsOptional()
  fitnessGoal?: FitnessGoal;
}
