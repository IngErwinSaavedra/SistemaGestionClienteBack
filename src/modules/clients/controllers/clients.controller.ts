// src/modules/clients/controllers/clients.controller.ts
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Param,
  Body,
} from '@nestjs/common';
import { ClientsService } from '../services/clients.service';
import { UpdateClientDto } from '../dto/update-client.dto';
import { CreateClientWithAddressDto } from '../dto/create-client-with-address.dto';

@Controller('clients')
export class ClientsController {
  constructor(private readonly clientsService: ClientsService) {}

  @Get()
  findAll() {
    return this.clientsService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: number) {
    return this.clientsService.findById(+id);
  }

  @Post()
  create(@Body() dto: CreateClientWithAddressDto) {
    return this.clientsService.create(dto);
  }

  @Put(':id')
  update(@Param('id') id: number, @Body() dto: UpdateClientDto) {
    return this.clientsService.update(+id, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: number) {
    return this.clientsService.remove(+id);
  }

  @Get('sector/:sectorId')
  getClientsBySector(@Param('sectorId') sectorId: number) {
    return this.clientsService.getClientsBySector(+sectorId);
  }
}
