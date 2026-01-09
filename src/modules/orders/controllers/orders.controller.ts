import { Controller, Param, Post } from '@nestjs/common';
import { OrdersService } from '../services/orders.service';

@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post(':id/assign-driver')
  assignDriver(@Param('id') id: number) {
    return this.ordersService.assignNearestDriver(Number(id));
  }
}
