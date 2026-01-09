import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Client } from '../entities/client.entity';
import { FindManyOptions, Repository } from 'typeorm';
import { Sector } from '../entities/sector.entity';

@Injectable()
export class ClientsRepository {
  constructor(
    @InjectRepository(Client)
    private readonly repository: Repository<Client>,
    @InjectRepository(Sector)
    private readonly sectorRepository: Repository<Sector>,
  ) {}

  // ================== CLIENT ==================
  findAll(options?: FindManyOptions<Client>) {
    // Si pasas opciones, las usa; si no, usa un default
    return this.repository.find(options || { relations: ['sector'] });
  }

  findById(id: number) {
    return this.repository.findOne({ where: { id }, relations: ['sector'] });
  }

  findByEmail(email: string) {
    return this.repository.findOne({ where: { email }, relations: ['sector'] });
  }

  async createClient(data: Partial<Client>) {
    const newClient = this.repository.create(data);
    return await this.repository.save(newClient);
  }

  update(id: number, data: Partial<Client>) {
    return this.repository.update(id, data);
  }

  remove(id: number) {
    return this.repository.delete(id);
  }

  async findBySector(sectorId: number) {
    return this.repository.find({
      where: { sector: { id: sectorId } },
      relations: ['sector'],
    });
  }

  // ================== SECTOR ==================
  findSectorById(id: number) {
    return this.sectorRepository.findOne({ where: { id } });
  }

  findSectorByName(name: string) {
    return this.sectorRepository.findOne({ where: { name } });
  }

  createSector(data: Partial<Sector>) {
    const sector = this.sectorRepository.create(data);
    return this.sectorRepository.save(sector);
  }
}
