// src/modules/clients/services/geocoding.service.ts
import { Injectable, Logger } from '@nestjs/common';
import { Client } from '@googlemaps/google-maps-services-js';

export interface GeocodingResult {
  lat: number;
  lng: number;
  sector: string;
}

@Injectable()
export class GeocodingService {
  private readonly logger = new Logger(GeocodingService.name);
  private client = new Client({});

  async geocode(address: string): Promise<GeocodingResult | null> {
    try {
      const res = await this.client.geocode({
        params: {
          address,
          key: process.env.GOOGLE_MAPS_KEY!,
          region: 'cl',
          language: 'es',
        },
      });

      if (!res.data.results.length) return null;

      const result = res.data.results[0];

      const lat = result.geometry.location.lat;
      const lng = result.geometry.location.lng;

      const components = result.address_components as Array<{
        long_name: string;
        types: string[];
      }>;
      const sector =
        components.find((c) => c.types.includes('neighborhood'))?.long_name ??
        components.find((c) => c.types.includes('sublocality_level_1'))
          ?.long_name ??
        components.find((c) => c.types.includes('sublocality'))?.long_name ??
        components.find((c) => c.types.includes('route'))?.long_name ??
        components.find((c) => c.types.includes('locality'))?.long_name ??
        'SIN_SECTOR';

      return { lat, lng, sector };
    } catch (error) {
      this.logger.error('Error geocoding', error);
      return null;
    }
  }
}
