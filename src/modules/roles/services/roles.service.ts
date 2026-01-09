import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from '../entities/role.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RolesService {
  constructor(
    @InjectRepository(Role)
    private readonly repo: Repository<Role>,
  ) {}

  create(name: string) {
    return this.repo.save({ name });
  }

  findAll() {
    return this.repo.find();
  }

  findByName(name: string) {
    return this.repo.findOne({ where: { name } });
  }
}
