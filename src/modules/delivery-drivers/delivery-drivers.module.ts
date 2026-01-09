import { forwardRef, Module } from '@nestjs/common';
import { DeliveryDriversService } from './services/delivery-drivers.service';
import { DeliveryDriversController } from './controllers/delivery-drivers.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DeliveryDriver } from './entities/delivery_driver.entity';
import { OrdersModule } from '../orders/orders.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([DeliveryDriver]),
    forwardRef(() => OrdersModule),
  ],
  providers: [DeliveryDriversService],
  controllers: [DeliveryDriversController],
  exports: [DeliveryDriversService, TypeOrmModule],
})
export class DeliveryDriversModule {}
