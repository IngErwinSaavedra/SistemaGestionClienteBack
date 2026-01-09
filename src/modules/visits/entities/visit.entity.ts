import { Address } from 'src/modules/addresses/entities/address.entity';
import { Client } from 'src/modules/clients/entities/client.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

export enum VisitStatus {
  COMPLETED = 'COMPLETADA',
  POSTPONED = 'POSTERGADA',
  NOT_FOUND = 'NO_ENCONTRADO',
}

@Entity('visits')
export class Visit {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Client, (client) => client.id, { eager: true })
  client: Client;

  @ManyToOne(() => Address, { eager: true })
  address: Address;

  @Column({ type: 'date' })
  visitDate: Date;

  @Column({
    type: 'enum',
    enum: VisitStatus,
    default: VisitStatus.POSTPONED,
  })
  status: VisitStatus;

  @Column({ type: 'text', nullable: true })
  comment: string;

  @CreateDateColumn()
  createdAt: Date;
}
