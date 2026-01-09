import { forwardRef, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrdersController } from './controllers/orders.controller';
import { OrdersService } from './services/orders.service';
import { Order } from './entities/order.entity';
import { DeliveryDriversModule } from '../delivery-drivers/delivery-drivers.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([Order]),
    forwardRef(() => DeliveryDriversModule),
  ],
  controllers: [OrdersController],
  providers: [OrdersService],
  exports: [OrdersService],
})
export class OrdersModule {}
