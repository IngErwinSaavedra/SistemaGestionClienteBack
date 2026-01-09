// src/dpa/services/dpa.service.ts
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Region } from '../entities/region.entity';
import { Comuna } from '../entities/comuna.entity';
import type {
  RegionDpa,
  ComunaDpa,
  ProvinciaDpa,
} from '../../clients/types/dpa.types';
import { Provincia } from '../entities/provincia.entity';

@Injectable()
export class DpaService {
  constructor(
    @InjectRepository(Region)
    private readonly regionRepo: Repository<Region>,
    @InjectRepository(Comuna)
    private readonly comunaRepo: Repository<Comuna>,
    @InjectRepository(Provincia)
    private readonly provinciaRepo: Repository<Provincia>,
  ) {}

  // Obtener todas las regiones para el primer select
  async getRegiones(): Promise<RegionDpa[]> {
    const regiones = await this.regionRepo.find({
      order: { region_id: 'ASC' },
    });

    return regiones.map(
      (r): RegionDpa => ({
        codigo: r.region_id.toString(),
        nombre: r.region_nombre,
      }),
    );
  }

  // Añade este método al final de tu clase DpaService
  async getProvinciasByRegion(regionId: string): Promise<ProvinciaDpa[]> {
    const id = Number(regionId);
    if (Number.isNaN(id)) return [];

    const provincias = await this.provinciaRepo.find({
      where: { region_id: id }, // Filtra por la FK de la región
      order: { provincia_nombre: 'ASC' },
    });

    return provincias.map(
      (p): ProvinciaDpa => ({
        codigo: p.provincia_id.toString(),
        nombre: p.provincia_nombre,
      }),
    );
  }

  // Obtener comunas filtrando por la relación de tablas (tu consulta SQL de prueba)
  async getComunasByRegion(regionId: string): Promise<ComunaDpa[]> {
    const id = Number(regionId);
    if (Number.isNaN(id)) return [];

    const comunas = await this.comunaRepo.find({
      where: {
        provincia: {
          region_id: id,
        },
      },
      relations: ['provincia'], // Realiza el INNER JOIN con provincias
      order: { comuna_nombre: 'ASC' },
    });

    return comunas.map(
      (c): ComunaDpa => ({
        codigo: c.comuna_id.toString(),
        nombre: c.comuna_nombre,
      }),
    );
  }

  /**
   * Este método replica tu consulta SQL de prueba:
   * Busca todas las comunas usando el ordinal (ej: 'XIV', 'RM')
   */
  async getComunasByOrdinal(ordinal: string): Promise<ComunaDpa[]> {
    const comunas = await this.comunaRepo.find({
      where: {
        provincia: {
          region: {
            region_ordinal: ordinal.toUpperCase(), // Simula el ILIKE al normalizar
          },
        },
      },
      relations: ['provincia', 'provincia.region'], // INNER JOIN a dos niveles
      order: { comuna_nombre: 'ASC' },
    });

    return comunas.map(
      (c): ComunaDpa => ({
        codigo: c.comuna_id.toString(),
        nombre: c.comuna_nombre,
      }),
    );
  }

  async getProvincias(): Promise<ProvinciaDpa[]> {
    const provincias = await this.provinciaRepo.find({
      order: { provincia_nombre: 'ASC' },
    });

    return provincias.map(
      (p): ProvinciaDpa => ({
        codigo: p.provincia_id.toString(), // Transformamos ID numérico a string
        nombre: p.provincia_nombre,
      }),
    );
  }

  async getComunasByProvincia(provinciaId: string): Promise<ComunaDpa[]> {
    const comunas = await this.comunaRepo.find({
      where: { provincia_id: Number(provinciaId) },
      order: { comuna_nombre: 'ASC' },
    });

    return comunas.map(
      (c): ComunaDpa => ({
        codigo: c.comuna_id.toString(),
        nombre: c.comuna_nombre,
      }),
    );
  }

  async getCiudadesByComuna(comunaId: string): Promise<ComunaDpa[]> {
    const id = Number(comunaId);
    if (Number.isNaN(id)) return [];

    const comuna = await this.comunaRepo.findOne({
      where: { comuna_id: id },
    });

    if (!comuna) return [];

    // Retornamos un arreglo con la comuna para que el select de Ciudad tenga datos
    return [
      {
        codigo: comuna.comuna_id.toString(),
        nombre: comuna.comuna_nombre,
      },
    ];
  }
}
