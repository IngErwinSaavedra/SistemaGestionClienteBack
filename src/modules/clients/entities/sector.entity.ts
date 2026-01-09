import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { Client } from './client.entity';

@Entity('sectors')
export class Sector {
  @PrimaryGeneratedColumn()
  id: number;
  @Column({ unique: true })
  name: string;
  @OneToMany(() => Client, (client) => client.sector)
  clients: Client[];
}
