import { Injectable } from '@nestjs/common';
import axios from 'axios';

@Injectable()
export class RoutesService {
  async calculateRoute(
    originLat: number,
    originLng: number,
    destLat: number,
    destLng: number,
  ) {
    const url = `https://router.project-osrm.org/route/v1/driving/${originLng},${originLat};${destLng},${destLat}?overview=full&geometries=geojson`;

    const { data } = await axios.get(url);

    const route = data.routes[0];

    return {
      distanceKm: Number((route.distance / 1000).toFixed(2)),
      durationMin: Number((route.duration / 60).toFixed(2)),
      geometry: route.geometry,
    };
  }
}
