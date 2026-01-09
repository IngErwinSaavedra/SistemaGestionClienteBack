// src/modules/clients/entities/client.entity.ts
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Region } from '../../dpa/entities/region.entity';
import { Provincia } from '../../dpa/entities/provincia.entity';
import { Comuna } from '../../dpa/entities/comuna.entity';
import { Sector } from './sector.entity';
import { Address } from 'src/modules/addresses/entities/address.entity';

export enum ClientPurchaseStatus {
  COMPLETED = 'COMPRÓ',
  POSTPONED = 'POSTERGADO',
  NOT_FOUND = 'NO_SE_ENCUENTRA',
  PENDING = 'PENDIENTE',
}

@Entity('clients')
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  phone: string;

  @OneToMany(() => Address, (address) => address.client)
  addresses: Address[];

  @Column({
    type: 'enum',
    enum: ClientPurchaseStatus,
    default: ClientPurchaseStatus.PENDING,
  })
  status: ClientPurchaseStatus;

  @Column({ type: 'date', nullable: true })
  next_visit_date: Date; // Fecha filtrable para la jornada

  @Column({ type: 'int', default: 0 })
  consecutive_absences: number; // Para controlar la regla de los 2 días

  @Column({ type: 'text', nullable: true })
  comments: string; // Guardar lo que solicita el cliente

  // --- AGREGAR ESTAS COLUMNAS ---
  @Column({ name: 'region_id', nullable: true }) // Cambia temporalmente a true
  region_id: number;

  @Column({ name: 'provincia_id', nullable: true })
  provincia_id: number;

  @Column({ name: 'comuna_id', nullable: true }) // Haz lo mismo con comuna si falla
  comuna_id: number;

  @Column({ nullable: true })
  ciudad: string;

  // Relaciones (Opcionales para lectura)
  @ManyToOne(() => Region)
  @JoinColumn({ name: 'region_id' })
  region: Region;

  @ManyToOne(() => Provincia)
  @JoinColumn({ name: 'provincia_id' })
  provincia: Provincia;

  @ManyToOne(() => Comuna)
  @JoinColumn({ name: 'comuna_id' })
  comuna: Comuna;

  @ManyToOne(() => Sector, { nullable: true })
  sector: Sector;
}
