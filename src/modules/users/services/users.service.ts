import { BadRequestException, Injectable } from '@nestjs/common';
import { UserRepository } from '../repository/user.repository';
import { CreateUserDto } from '../dto/create-user.dto';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(private readonly usersRepository: UserRepository) {}

  findAll() {
    return this.usersRepository.findAll();
  }

  findById(id: number) {
    return this.usersRepository.findById(id);
  }

  findByEmail(email: string) {
    return this.usersRepository.findByEmail(email);
  }

  async create(dto: CreateUserDto) {
    const existing = await this.usersRepository.findByEmail(dto.email);

    if (existing) {
      throw new BadRequestException('Email already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    return this.usersRepository.createUser({
      ...dto,
      password: hashedPassword,
    });
  }

  async saveResetToken(id: number, token: string, expires: Date) {
    return this.usersRepository.update(id, {
      resetToken: token,
      resetTokenExpires: expires,
    });
  }

  async findByResetToken(token: string) {
    const user = await this.usersRepository.findByResetToken(token);
    if (!user) return null;
    if (!user.resetTokenExpires || user.resetTokenExpires < new Date()) {
      return null;
    }

    return user;
  }

  async resetPassword(id: number, newPassword: string) {
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    return this.usersRepository.update(id, {
      password: hashedPassword,
      resetToken: null,
      resetTokenExpires: null,
    });
  }
}
