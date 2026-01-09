import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  DeliveryDriver,
  DriverStatus,
} from '../entities/delivery_driver.entity';
import { Repository } from 'typeorm';
import { CreateDriverDto } from '../dto/create-driver.dto';
import { UpdateLocationDto } from '../dto/update-location.dto';

@Injectable()
export class DeliveryDriversService {
  constructor(
    @InjectRepository(DeliveryDriver)
    private readonly driverRepo: Repository<DeliveryDriver>,
  ) {}

  create(dto: CreateDriverDto) {
    const driver = this.driverRepo.create(dto);
    return this.driverRepo.save(driver);
  }

  findAll() {
    return this.driverRepo.find();
  }

  findAvailable() {
    return this.driverRepo.find({
      where: { status: DriverStatus.AVAILABLE },
    });
  }

  async updateLocation(id: number, dto: UpdateLocationDto) {
    const driver = await this.driverRepo.findOneBy({ id });
    if (!driver) throw new NotFoundException('Repartidor no encontrado');

    driver.latitude = dto.latitude;
    driver.longitude = dto.longitude;

    return this.driverRepo.save(driver);
  }

  async findNearestDriver(latitude: number, longitude: number) {
    const drivers = await this.driverRepo.find({
      where: {
        status: DriverStatus.AVAILABLE,
      },
    });

    let nearestDriver: DeliveryDriver | null = null;
    let minDistance = Infinity;

    for (const driver of drivers) {
      if (driver.latitude == null || driver.longitude == null) continue;

      const distance = this.calculateDistance(
        latitude,
        longitude,
        Number(driver.latitude),
        Number(driver.longitude),
      );

      if (distance < minDistance) {
        minDistance = distance;
        nearestDriver = driver;
      }
    }

    if (!nearestDriver) return null;

    return {
      driverId: nearestDriver.id,
      fullName: nearestDriver.full_name,
      distanceKm: Number(minDistance.toFixed(2)),
      latitude: nearestDriver.latitude,
      longitude: nearestDriver.longitude,
    };
  }

  private calculateDistance(
    lat1: number,
    lon1: number,
    lat2: number,
    lon2: number,
  ): number {
    const R = 6371; // km
    const dLat = this.toRad(lat2 - lat1);
    const dLon = this.toRad(lon2 - lon1);

    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(this.toRad(lat1)) *
        Math.cos(this.toRad(lat2)) *
        Math.sin(dLon / 2) ** 2;

    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }

  private toRad(value: number): number {
    return (value * Math.PI) / 180;
  }
}
