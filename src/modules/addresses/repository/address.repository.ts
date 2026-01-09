import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Address } from '../entities/address.entity';
import { Repository } from 'typeorm';

@Injectable()
export class AddressRepository {
  constructor(
    @InjectRepository(Address)
    private readonly repository: Repository<Address>,
  ) {}

  async create(address: Partial<Address>): Promise<Address> {
    const entity = this.repository.create(address);
    return this.repository.save(entity);
  }

  async findById(id: number): Promise<Address | null> {
    return this.repository.findOne({
      where: { id },
      relations: ['client', 'comuna'],
    });
  }

  async findByIdAndClient(
    addressId: number,
    clientId: number,
  ): Promise<Address | null> {
    return this.repository.findOne({
      where: {
        id: addressId,
        client: { id: clientId },
      },
      relations: ['client', 'comuna'],
    });
  }

  async save(address: Address): Promise<Address> {
    return this.repository.save(address);
  }
}
