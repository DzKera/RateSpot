import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReviewsModule } from '../review/reviews.module.js';
import { Place } from './entities/place.entity.js';
import { PlacesController } from './places.controller.js';
import { PlacesService } from './places.service.js';
@Module({
  imports: [TypeOrmModule.forFeature([Place]), ReviewsModule],
  controllers: [PlacesController],
  providers: [PlacesService],
})
export class PlacesModule {}
