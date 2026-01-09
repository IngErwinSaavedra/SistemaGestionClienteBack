import { DeliveryDriver } from '../../delivery-drivers/entities/delivery_driver.entity';
import type { Relation } from 'typeorm';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

export enum OrderStatus {
  PENDING = 'PENDING',
  ASSIGNED = 'ASSIGNED',
  DELIVERED = 'DELIVERED',
}

@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('decimal', { precision: 10, scale: 7 })
  delivery_latitude: number;

  @Column('decimal', { precision: 10, scale: 7 })
  delivery_longitude: number;

  @Column({
    type: 'enum',
    enum: OrderStatus,
    default: OrderStatus.PENDING,
  })
  status: OrderStatus;

  @ManyToOne(() => DeliveryDriver, (driver) => driver.orders, {
    nullable: true,
  })
  driver: Relation<DeliveryDriver>;

  @CreateDateColumn()
  created_at: Date;
}
