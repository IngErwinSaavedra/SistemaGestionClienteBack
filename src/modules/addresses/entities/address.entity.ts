// src/modules/addresses/entities/address.entity.ts
import { Client } from 'src/modules/clients/entities/client.entity';
import { Comuna } from 'src/modules/dpa/entities/comuna.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => Client, (client) => client.addresses, { nullable: false })
  @JoinColumn({ name: 'client_id' })
  client: Client;

  // 📍 Dirección libre (urbana o rural)
  @Column({ type: 'varchar', length: 255 })
  street: string;

  // 🏠 Número SOLO si existe (urbano)
  @Column({ nullable: true })
  number?: string;

  // 🧭 Referencia adicional (rural / indicaciones)
  @Column({ nullable: true })
  reference?: string;

  // 📌 Sector o localidad
  @Column()
  sector: string;

  @ManyToOne(() => Comuna, { nullable: false })
  @JoinColumn({ name: 'comuna_id' })
  comuna: Comuna;

  @Column('decimal', { precision: 10, scale: 7, nullable: true })
  lat?: number;

  @Column('decimal', { precision: 10, scale: 7, nullable: true })
  lng?: number;

  @Column({ default: false })
  isPrimary: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @Column({ default: false })
  isRural: boolean;
}
