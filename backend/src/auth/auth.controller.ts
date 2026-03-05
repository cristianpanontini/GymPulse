import { Controller, Post, Body, Get, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User, AuthResponse, ApiResponse } from '@gymtracker/types';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  async register(@Body() registerDto: RegisterDto): Promise<ApiResponse<AuthResponse>> {
    const data = await this.authService.register(registerDto);
    return {
      success: true,
      data,
      message: 'User registered successfully',
    };
  }

  @Post('login')
  async login(@Body() loginDto: LoginDto): Promise<ApiResponse<AuthResponse>> {
    const data = await this.authService.login(loginDto);
    return {
      success: true,
      data,
      message: 'Login successful',
    };
  }

  @Get('me')
  @UseGuards(JwtAuthGuard)
  async getMe(@CurrentUser() user: User): Promise<ApiResponse<User>> {
    return {
      success: true,
      data: user,
    };
  }

  @Post('forgot-password')
  async forgotPassword(@Body() body: { email: string }): Promise<ApiResponse<void>> {
    // TODO: Implement password reset logic in future iteration
    // For now, return success message
    return {
      success: true,
      message: 'Password reset email sent (not implemented in MVP)',
    };
  }

  @Post('reset-password')
  async resetPassword(
    @Body() body: { token: string; newPassword: string },
  ): Promise<ApiResponse<void>> {
    // TODO: Implement password reset logic in future iteration
    return {
      success: true,
      message: 'Password reset successful (not implemented in MVP)',
    };
  }
}
