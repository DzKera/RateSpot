import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Place } from '../places/entities/place.entity.js';
import { Review } from './entities/review.entity.js';
import { ReviewsController } from './review.controller.js';
import { ReviewsService } from './review.service.js';

@Module({
  imports: [TypeOrmModule.forFeature([Review, Place])],
  controllers: [ReviewsController],
  providers: [ReviewsService],
  exports: [ReviewsService],
})
export class ReviewsModule {}
