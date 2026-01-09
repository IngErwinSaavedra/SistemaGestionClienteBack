import { Body, Controller, Get, Param, Patch, Post } from '@nestjs/common';
import { UpdateLocationDto } from '../dto/update-location.dto';
import { DeliveryDriversService } from '../services/delivery-drivers.service';
import { CreateDriverDto } from '../dto/create-driver.dto';

@Controller('delivery-drivers')
export class DeliveryDriversController {
  constructor(private readonly service: DeliveryDriversService) {}

  @Post()
  create(@Body() dto: CreateDriverDto) {
    return this.service.create(dto);
  }

  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get('available')
  findAvailable() {
    return this.service.findAvailable();
  }

  @Patch(':id/location')
  updateLocation(@Param('id') id: number, @Body() dto: UpdateLocationDto) {
    return this.service.updateLocation(+id, dto);
  }
}
