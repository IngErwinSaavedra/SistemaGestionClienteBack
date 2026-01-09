import {
  Injectable,
  UnauthorizedException,
  BadRequestException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UsersService } from 'src/modules/users/services/users.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from '../dto/login.dto';
import { RegisterDto } from '../dto/register.dto';
import { v4 as uuidv4 } from 'uuid';
import { MailService } from './mail.service';
import { Repository } from 'typeorm';
import { RefreshToken } from '../entities/refresh-token.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly mailService: MailService,
    private readonly jwt: JwtService,
    @InjectRepository(RefreshToken)
    private readonly refreshTokenRepository: Repository<RefreshToken>,
  ) {}

  private sanitizeUser(user: any) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      isActive: user.isActive,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    };
  }

  async login(dto: LoginDto) {
    const user = await this.usersService.findByEmail(dto.email);
    if (!user) throw new UnauthorizedException('Invalid credentials');

    const isMatch = await bcrypt.compare(dto.password, user.password);
    if (!isMatch) throw new UnauthorizedException('Invalid credentials');

    const payload = { id: user.id, email: user.email };
    const token = await this.jwt.signAsync(payload);

    return {
      message: 'Login successful',
      access_token: token,
      user: this.sanitizeUser(user),
    };
  }

  async logout(userId: number) {
    await this.refreshTokenRepository.delete({ user: { id: userId } });
    return { message: 'Logout successful' };
  }

  async register(dto: RegisterDto) {
    const existing = await this.usersService.findByEmail(dto.email);
    if (existing) throw new BadRequestException('Email already exists');

    const user = await this.usersService.create(dto);

    return {
      message: 'User created successfully',
      user: this.sanitizeUser(user),
    };
  }

  // SOLICITAR RESET
  async requestPasswordReset(email: string) {
    const user = await this.usersService.findByEmail(email);

    // 🔒 Mensaje genérico (no revelar si existe)
    if (!user) {
      return {
        message: 'If the email exists, a reset link will be sent',
      };
    }

    const resetToken = uuidv4();
    const expires = new Date();
    expires.setMinutes(expires.getMinutes() + 30);

    await this.usersService.saveResetToken(user.id, resetToken, expires);

    try {
      await this.mailService.sendResetPasswordEmail(user.email, resetToken);
    } catch (error) {
      console.error('Mail error:', error);
      throw new BadRequestException('Unable to send reset email');
    }

    return {
      message: 'If the email exists, a reset link will be sent',
    };
  }

  // RESET PASSWORD
  async resetPassword(resetToken: string, newPassword: string) {
    const user = await this.usersService.findByResetToken(resetToken);
    if (!user) throw new BadRequestException('Invalid token');

    // Validar expiración
    if (user.resetTokenExpires && user.resetTokenExpires < new Date()) {
      throw new BadRequestException('Invalid or expired token');
    }

    if (newPassword.length < 8) {
      throw new BadRequestException('Password must be at least 8 characters');
    }

    // Actualizar contraseña y eliminar token
    await this.usersService.resetPassword(user.id, newPassword);

    return { message: 'Password reset successful' };
  }

  async refreshToken(refreshToken: string) {
    const storedToken = await this.refreshTokenRepository.findOne({
      where: { token: refreshToken },
      relations: ['user'],
    });

    if (!storedToken) {
      throw new UnauthorizedException('Invalid refresh token');
    }

    if (storedToken.expiresAt < new Date()) {
      throw new UnauthorizedException('Refresh token expired');
    }

    const payload = {
      id: storedToken.user.id,
      email: storedToken.user.email,
    };

    const newAccessToken = this.jwt.sign(payload, {
      expiresIn: '120m',
    });

    return {
      accessToken: newAccessToken,
    };
  }
}
