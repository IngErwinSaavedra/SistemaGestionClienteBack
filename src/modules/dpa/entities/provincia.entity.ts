import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryColumn,
} from 'typeorm';
import { Region } from './region.entity';
import { Comuna } from './comuna.entity';

@Entity('provincias')
export class Provincia {
  @PrimaryColumn()
  provincia_id: number;

  // Asegúrate de especificar el nombre exacto de la columna de tu SQL
  @Column({ name: 'provincia_nombre', type: 'varchar', length: 64 })
  provincia_nombre: string;

  @Column()
  region_id: number;

  @ManyToOne(() => Region, (region) => region.provincias)
  @JoinColumn({ name: 'region_id' })
  region: Region;

  @OneToMany(() => Comuna, (comuna) => comuna.provincia)
  comunas: Comuna[];
}
