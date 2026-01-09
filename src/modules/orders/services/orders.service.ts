import { Injectable, NotFoundException } from '@nestjs/common';
import { Order, OrderStatus } from '../entities/order.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  DeliveryDriver,
  DriverStatus,
} from 'src/modules/delivery-drivers/entities/delivery_driver.entity';
import { DataSource } from 'typeorm/browser';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly orderRepo: Repository<Order>,
    @InjectRepository(DeliveryDriver)
    private readonly driverRepo: Repository<DeliveryDriver>,
    private readonly dataSource: DataSource,
  ) {}

  async assignNearestDriver(orderId: number) {
    return this.dataSource.transaction(async (manager) => {
      const order = await manager.findOne(Order, {
        where: { id: orderId },
      });

      if (!order) throw new NotFoundException('Order not found');

      const drivers = await manager.find(DeliveryDriver, {
        where: { status: DriverStatus.AVAILABLE },
      });

      if (drivers.length === 0)
        throw new NotFoundException('No hay repartidores disponibles');

      let nearest: DeliveryDriver | null = null;
      let minDistance = Infinity;

      for (const driver of drivers) {
        if (driver.latitude == null || driver.longitude == null) continue;

        const distance = this.calculateDistance(
          Number(order.delivery_latitude),
          Number(order.delivery_longitude),
          Number(driver.latitude),
          Number(driver.longitude),
        );

        if (distance < minDistance) {
          minDistance = distance;
          nearest = driver;
        }
      }

      if (!nearest)
        throw new NotFoundException('No se encontró repartidor cercano');

      // 🔒 Bloquear repartidor
      nearest.status = DriverStatus.ON_ROUTE;

      order.driver = nearest;
      order.status = OrderStatus.ASSIGNED;

      await manager.save(nearest);
      await manager.save(order);

      return {
        orderId: order.id,
        driverId: nearest.id,
        distanceKm: Number(minDistance.toFixed(2)),
      };
    });
  }

  private calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ): number {
    const R = 6371;
    const dLat = ((lat2 - lat1) * Math.PI) / 180;
    const dLon = ((lon2 - lon1) * Math.PI) / 180;

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos((lat1 * Math.PI) / 180) *
        Math.cos((lat2 * Math.PI) / 180) *
        Math.sin(dLon / 2) ** 2;

    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  }
}
