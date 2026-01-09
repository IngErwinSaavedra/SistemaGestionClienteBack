// src/modules/clients/clients.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Client } from './entities/client.entity';
import { ClientsRepository } from './repository/clients.repository';
import { ClientsService } from './services/clients.service';
import { GeocodingService } from './services/geocoding.service';
import { ClientsController } from './controllers/clients.controller';
import { AddressesModule } from '../addresses/addresses.module';
import { Address } from '../addresses/entities/address.entity';
import { Comuna } from '../dpa/entities/comuna.entity';
import { Sector } from './entities/sector.entity';
import { Order } from '../orders/entities/order.entity';

@Module({
  imports: [
    TypeOrmModule.forFeature([Client, Sector, Address, Comuna, Order]),
    AddressesModule,
  ],
  providers: [ClientsRepository, ClientsService, GeocodingService],
  controllers: [ClientsController],
})
export class ClientsModule {}
