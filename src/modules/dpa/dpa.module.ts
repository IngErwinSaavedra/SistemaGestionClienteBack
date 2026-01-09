import { Module } from '@nestjs/common';
import { DpaService } from './services/dpa.service';
import { DpaController } from './controllers/dpa.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Region } from './entities/region.entity';
import { Provincia } from './entities/provincia.entity';
import { Comuna } from './entities/comuna.entity';

@Module({
  controllers: [DpaController],
  providers: [DpaService],
  imports: [TypeOrmModule.forFeature([Region, Provincia, Comuna])],
  exports: [DpaService],
})
export class DpaModule {}
