import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  CreateDateColumn,
} from 'typeorm';
import { Client } from './client.entity';

@Entity('visit_comments')
export class VisitComment {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn()
  created_at: Date;

  @Column({ type: 'text' })
  content: string; // "Solicita que pasen después de las 4pm"

  @Column({ type: 'float', nullable: true })
  latitude: number; // Geolocalización al momento de guardar el comentario

  @Column({ type: 'float', nullable: true })
  longitude: number;

  @ManyToOne(() => Client, (client) => client.id)
  client: Client;
}
