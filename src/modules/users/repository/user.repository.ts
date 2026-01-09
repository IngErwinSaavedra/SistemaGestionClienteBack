import { BadRequestException, Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from '../entities/user.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class UserRepository {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>,
  ) {}

  findAll(): Promise<User[]> {
    return this.repository.find();
  }

  findById(id: number): Promise<User | null> {
    return this.repository.findOneBy({ id });
  }

  findByEmail(email: string): Promise<User | null> {
    return this.repository.findOneBy({ email });
  }

  // renamed to avoid conflict
  createUser(data: Partial<User>): Promise<User> {
    const user = this.repository.create(data);
    return this.repository.save(user);
  }

  update(id: number, data: Partial<User>) {
    return this.repository.update(id, data);
  }

  remove(id: number) {
    return this.repository.delete(id);
  }

  saveResetToken(id: number, token: string, expires: Date) {
    return this.repository.update(id, {
      resetToken: token,
      resetTokenExpires: expires,
    });
  }

  findByResetToken(token: string): Promise<User | null> {
    return this.repository.findOneBy({ resetToken: token });
  }

  async updatePassword(id: number, password: string) {
    try {
      return await this.repository.update(id, {
        password,
        resetToken: null,
        resetTokenExpires: null,
      });
    } catch (error) {
      throw new BadRequestException('Unable to update password', error.message);
    }
  }
}
