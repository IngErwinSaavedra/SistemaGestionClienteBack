// src/modules/clients/services/clients.service.ts
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';

import { ClientsRepository } from '../repository/clients.repository';
import { UpdateClientDto } from '../dto/update-client.dto';
import { CreateClientWithAddressDto } from '../dto/create-client-with-address.dto';

import { GeocodingService } from './geocoding.service';

import { Client, ClientPurchaseStatus } from '../entities/client.entity';
import { Address } from 'src/modules/addresses/entities/address.entity';
import { AddressRepository } from 'src/modules/addresses/repository/address.repository';

import { Comuna } from 'src/modules/dpa/entities/comuna.entity';
import { Sector } from 'src/modules/orders/entities/sector.entity';

@Injectable()
export class ClientsService {
  constructor(
    private readonly dataSource: DataSource,
    private readonly clientsRepository: ClientsRepository,
    private readonly geocodingService: GeocodingService,
    private readonly addressRepository: AddressRepository,

    @InjectRepository(Comuna)
    private readonly comunaRepo: Repository<Comuna>,

    @InjectRepository(Sector)
    private readonly sectorRepo: Repository<Sector>,
  ) {}

  /* =========================
   * CRUD BÁSICO
   * ========================= */

  findAll() {
    return this.clientsRepository.findAll({
      // IMPORTANTE: Los nombres deben coincidir con los @OneToMany de tu ClientEntity
      relations: ['addresses', 'addresses.comuna', 'sector'],
    });
  }

  async findById(id: number) {
    const client = await this.clientsRepository.findById(id);
    if (!client) {
      throw new NotFoundException('Client not found');
    }
    return client;
  }

  /* =========================
   * CREATE CLIENT + ADDRESS
   * ========================= */

  async create(dto: CreateClientWithAddressDto) {
    const qr = this.dataSource.createQueryRunner();
    await qr.connect();
    await qr.startTransaction();

    try {
      // 1️⃣ Validar comuna
      const comuna = await qr.manager.findOne(Comuna, {
        where: { comuna_id: dto.address.comunaId },
      });

      if (!comuna) {
        throw new BadRequestException('Comuna no encontrada');
      }

      // 2️⃣ Construir dirección completa
      const fullAddress = this.buildFullAddress(
        dto.address.street,
        comuna.comuna_nombre,
      );

      // 3️⃣ Geocodificación
      const geo = await this.geocodingService.geocode(fullAddress);

      if (geo?.lat == null || geo.lng == null) {
        throw new BadRequestException('No se pudo geolocalizar la dirección');
      }

      // 4️⃣ Sector
      let sectorEntity: Sector | null = null;

      if (dto.client.sector) {
        sectorEntity = await qr.manager.findOne(Sector, {
          where: { name: dto.client.sector },
        });

        if (!sectorEntity) {
          sectorEntity = qr.manager.create(Sector, {
            name: dto.client.sector,
          });
          sectorEntity = await qr.manager.save(sectorEntity);
        }

        // 5️⃣ Cliente
        const client = qr.manager.create(Client, {
          name: dto.client.name,
          email: dto.client.email,
          phone: dto.client.phone,
          sector: sectorEntity ?? null,
        });

        const savedClient = await qr.manager.save(client);

        // 6️⃣ Determinar si es rural
        const isRural =
          !dto.address.number ||
          !!dto.address.reference ||
          dto.address.street.toLowerCase().includes('ruta');

        // 6️⃣ Dirección
        const address = qr.manager.create(Address, {
          street: dto.address.street,
          number: dto.address.number,
          reference: dto.address.reference,
          sector: dto.address.sector?.trim() || 'SIN_SECTOR',
          lat: geo.lat,
          lng: geo.lng,
          isRural,
          isPrimary: dto.address.isPrimary ?? true,
          client: savedClient,
          comuna,
        });

        await qr.manager.save(address);

        await qr.commitTransaction();
        return savedClient;
      }
    } catch (error) {
      await qr.rollbackTransaction();
      throw error;
    } finally {
      await qr.release();
    }
  }

  /* =========================
   * UPDATE / DELETE
   * ========================= */

  async update(id: number, dto: UpdateClientDto) {
    await this.findById(id);
    return this.clientsRepository.update(id, dto);
  }

  async remove(id: number) {
    await this.findById(id);
    return this.clientsRepository.remove(id);
  }

  async getClientsBySector(sectorId: number) {
    return this.clientsRepository.findBySector(sectorId);
  }

  /* =========================
   * VISIT STATUS
   * ========================= */

  async updateVisitStatus(
    clientId: number,
    updateData: {
      status: ClientPurchaseStatus;
      newComment?: string;
      addressId?: number;
      lat?: number;
      lng?: number;
      rescheduleDate?: Date;
    },
  ) {
    const client = await this.findById(clientId);

    const today = new Date();
    const dateTag = today.toLocaleDateString('es-CL');

    if (updateData.newComment) {
      const newEntry = `[${dateTag}] [${updateData.status}]: ${updateData.newComment}`;
      client.comments = client.comments
        ? `${newEntry}\n${client.comments}`
        : newEntry;
    }

    switch (updateData.status) {
      case ClientPurchaseStatus.COMPLETED:
        client.next_visit_date = this.addDays(today, 15);
        client.consecutive_absences = 0;
        break;

      case ClientPurchaseStatus.POSTPONED:
        client.next_visit_date =
          updateData.rescheduleDate ?? this.addDays(today, 7);
        client.consecutive_absences = 0;
        break;

      case ClientPurchaseStatus.NOT_FOUND:
        client.consecutive_absences += 1;
        client.next_visit_date =
          client.consecutive_absences < 2
            ? this.addDays(today, 1)
            : this.addDays(today, 7);
        if (client.consecutive_absences >= 2) {
          client.consecutive_absences = 0;
        }
        break;
    }

    if (
      updateData.addressId &&
      (updateData.lat !== undefined || updateData.lng !== undefined)
    ) {
      const address = await this.addressRepository.findByIdAndClient(
        updateData.addressId,
        clientId,
      );

      if (!address) {
        throw new BadRequestException(
          'Dirección no encontrada para el cliente',
        );
      }

      if (updateData.lat !== undefined) address.lat = updateData.lat;
      if (updateData.lng !== undefined) address.lng = updateData.lng;

      await this.addressRepository.save(address);
    }

    return this.clientsRepository.update(client.id, client);
  }

  /* =========================
   * UTILS
   * ========================= */

  private buildFullAddress(street: string, comuna: string, region?: string) {
    return `${street}, ${comuna}, ${region ?? 'Chile'}`;
  }
  private addDays(date: Date, days: number): Date {
    const result = new Date(date);
    result.setDate(result.getDate() + days);
    return result;
  }
}
