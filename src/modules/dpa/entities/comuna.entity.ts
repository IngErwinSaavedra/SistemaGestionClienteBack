import { Column, Entity, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { Provincia } from './provincia.entity';

@Entity('comunas')
export class Comuna {
  @PrimaryColumn()
  comuna_id: number;

  @Column({ name: 'comuna_nombre', type: 'varchar', length: 64 })
  comuna_nombre: string;

  // Definimos la columna de la FK explícitamente
  @Column()
  provincia_id: number;

  // Relación ManyToOne
  @ManyToOne(() => Provincia, (provincia) => provincia.comunas)
  @JoinColumn({ name: 'provincia_id' }) // Esto vincula la propiedad provincia_id con la relación
  provincia: Provincia;
}
