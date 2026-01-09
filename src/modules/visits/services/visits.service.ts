import { InjectRepository } from '@nestjs/typeorm';
import { Visit, VisitStatus } from '../entities/visit.entity';
import { Repository } from 'typeorm';
import {
  Client,
  ClientPurchaseStatus,
} from 'src/modules/clients/entities/client.entity';
import { Address } from 'src/modules/addresses/entities/address.entity';
import { NotFoundException } from '@nestjs/common';
import { addDays } from 'date-fns';

export class VisitsService {
  constructor(
    @InjectRepository(Visit)
    private readonly visitRepo: Repository<Visit>,

    @InjectRepository(Client)
    private readonly clientRepo: Repository<Client>,

    @InjectRepository(Address)
    private readonly addressRepo: Repository<Address>,
  ) {}

  async create(dto: { clientId: number; addressId: number; visitDate: Date }) {
    const client = await this.clientRepo.findOneBy({ id: dto.clientId });
    if (!client) throw new Error('Client not found');

    const address = await this.addressRepo.findOneBy({ id: dto.addressId });
    if (!address) throw new Error('Address not found');

    const visit = this.visitRepo.create({
      client,
      address,
      visitDate: dto.visitDate,
      status: VisitStatus.POSTPONED,
    });

    return this.visitRepo.save(visit);
  }

  async closeVisit(id: number, status: VisitStatus, comment?: string) {
    const visit = await this.visitRepo.findOne({
      where: { id },
      relations: ['client'],
    });
    if (!visit) throw new NotFoundException('Visit not found');

    visit.status = status;

    if (comment !== undefined) {
      visit.comment = comment;
    }

    const client = visit.client;

    switch (status) {
      case VisitStatus.COMPLETED:
        client.status = ClientPurchaseStatus.COMPLETED;
        client.consecutive_absences = 0;
        client.next_visit_date = addDays(visit.visitDate, 15);
        break;
      case VisitStatus.POSTPONED:
        client.consecutive_absences = 0;
        client.next_visit_date = addDays(visit.visitDate, 7);
        break;
      case VisitStatus.NOT_FOUND:
        client.consecutive_absences += 1;
        if (client.consecutive_absences >= 2) {
          client.status = ClientPurchaseStatus.NOT_FOUND;
        }
        client.next_visit_date = addDays(visit.visitDate, 3);
        break;
    }

    await this.clientRepo.save(client);
    return this.visitRepo.save(visit);
  }

  async getByDate(date: string) {
    return this.visitRepo.find({
      where: {
        visitDate: new Date(date),
        status: VisitStatus.POSTPONED,
      },
      relations: {
        client: true,
        address: true,
      },
      order: {
        address: {
          sector: 'ASC',
        },
        createdAt: 'ASC',
      },
    });
  }
}
