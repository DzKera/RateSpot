import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Place } from './entities/place.entity.js';
import { PlacesController } from './places.controller.js';
import { PlacesService } from './places.service.js';
import { ReviewsModule } from '../review/review.module.js';

@Module({
  imports: [TypeOrmModule.forFeature([Place]), ReviewsModule],
  controllers: [PlacesController],
  providers: [PlacesService],
})
export class PlacesModule {}
