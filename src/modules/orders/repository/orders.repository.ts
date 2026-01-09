import { InjectRepository } from '@nestjs/typeorm';
import { Order } from '../entities/order.entity';
import { Repository } from 'typeorm';

export class OrdersRepository {
  constructor(
    @InjectRepository(Order)
    private readonly repository: Repository<Order>,
  ) {}

  // Crear un nuevo pedido
  async createOrder(data: Partial<Order>): Promise<Order> {
    const order = this.repository.create(data);
    return this.repository.save(order);
  }

  // Actualizar un pedido
  async updateOrder(id: number, data: Partial<Order>) {
    return this.repository.update(id, data);
  }

  // Eliminar un pedido
  async removeOrder(id: number) {
    return this.repository.delete(id);
  }
}
