import { Body, Controller, Get, Post, UseGuards } from '@nestjs/common';
import { RolesService } from '../services/roles.service';
import { Roles } from 'src/common/decorators/role.decorator';
import { JwtAuthGuard } from 'src/modules/auth/guards/jwt-auth.guard';
import { Role } from '../entities/role.entity';

@Controller('roles')
@UseGuards(JwtAuthGuard, Role)
@Roles('ADMIN')
export class RolesController {
  constructor(private service: RolesService) {}

  @Post()
  create(@Body('name') name: string) {
    return this.service.create(name);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }
}
