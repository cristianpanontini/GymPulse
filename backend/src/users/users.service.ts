import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UpdateProfileDto } from './dto/update-profile.dto';
import { User } from '@gymtracker/types';

@Injectable()
export class UsersService {
  constructor(private prisma: PrismaService) {}

  async findById(id: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        dni: true,
        role: true,
        isActive: true,
        firstName: true,
        lastName: true,
        age: true,
        weight: true,
        height: true,
        sex: true,
        experienceLevel: true,
        fitnessGoal: true,
        assignedRoutineId: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  }

  async findByEmail(email: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
      select: {
        id: true,
        email: true,
        dni: true,
        role: true,
        isActive: true,
        firstName: true,
        lastName: true,
        age: true,
        weight: true,
        height: true,
        sex: true,
        experienceLevel: true,
        fitnessGoal: true,
        assignedRoutineId: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return user;
  }

  async updateProfile(userId: string, updateProfileDto: UpdateProfileDto): Promise<User> {
    // Check if user exists
    const existingUser = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!existingUser) {
      throw new NotFoundException('User not found');
    }

    // Update user profile
    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data: updateProfileDto,
      select: {
        id: true,
        email: true,
        dni: true,
        role: true,
        isActive: true,
        firstName: true,
        lastName: true,
        age: true,
        weight: true,
        height: true,
        sex: true,
        experienceLevel: true,
        fitnessGoal: true,
        assignedRoutineId: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    return updatedUser;
  }
}
