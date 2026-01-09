import { Controller, Get, Param } from '@nestjs/common';
import { DpaService } from '../services/dpa.service';
import type { RegionDpa } from '../../clients/types/dpa.types';

@Controller('dpa')
export class DpaController {
  constructor(private readonly dpaService: DpaService) {}

  @Get('regiones')
  async getRegiones(): Promise<RegionDpa[]> {
    // Al definir el tipo de retorno, ESLint deja de marcar "no-unsafe-return"
    return this.dpaService.getRegiones();
  }

  @Get('regiones/:regionId/provincias')
  async getProvinciasPorRegion(@Param('regionId') regionId: string) {
    return this.dpaService.getProvinciasByRegion(regionId);
  }

  @Get('comunas/:comunaId/ciudades')
  async getCiudades(@Param('comunaId') comunaId: string) {
    return this.dpaService.getCiudadesByComuna(comunaId);
  }

  @Get('provincias')
  async getProvincias() {
    return this.dpaService.getProvincias();
  }

  @Get('provincias/:provinciaId/comunas')
  async getComunas(@Param('provinciaId') provinciaId: string) {
    return this.dpaService.getComunasByProvincia(provinciaId);
  }

  @Get('regiones/:regionId/comunas') // <-- Esta es la ruta que falta
  async getComunasPorRegion(@Param('regionId') regionId: string) {
    // Llama al método del servicio que ya hace el JOIN con provincias
    return this.dpaService.getComunasByRegion(regionId);
  }
}
