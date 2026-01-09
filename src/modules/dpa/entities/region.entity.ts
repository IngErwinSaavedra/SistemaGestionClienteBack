import { Column, Entity, OneToMany, PrimaryColumn } from 'typeorm';
import { Provincia } from './provincia.entity';

@Entity('regiones')
export class Region {
  @PrimaryColumn()
  region_id: number;

  @Column({ name: 'region_nombre' }) // Especifica el nombre exacto del SQL
  region_nombre: string;

  @Column({ name: 'region_ordinal' })
  region_ordinal: string;

  @OneToMany(() => Provincia, (provincia) => provincia.region)
  provincias: Provincia[];
}
