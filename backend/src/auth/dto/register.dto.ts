import { IsEmail, IsNotEmpty, IsString, MinLength, IsEnum, IsOptional, IsNumber, IsPositive, Min, Max } from 'class-validator';
import { Sex, ExperienceLevel, FitnessGoal } from '@gymtracker/types';

export class RegisterDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsString()
  @MinLength(6)
  @IsNotEmpty()
  password: string;

  @IsString()
  @IsNotEmpty()
  dni: string;

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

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
