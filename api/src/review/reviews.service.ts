import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Place } from '../places/entities/place.entity.js';
import { CreateReviewDto } from './dto/create-reviews.dto.js';
import { Review } from './entities/reviews.entity.js';

const round = (n: number) => Math.round(n * 10) / 10;

@Injectable()
export class ReviewsService {
  constructor(
    @InjectRepository(Review) private reviews: Repository<Review>,
    @InjectRepository(Place) private places: Repository<Place>,
  ) {}
  async ratings(placeId?: number) {
    const q = this.reviews
      .createQueryBuilder('r')
      .select('r.placeId', 'placeId')
      .addSelect('AVG(r.foodRating)', 'food')
      .addSelect('AVG(r.serviceRating)', 'service')
      .addSelect('AVG(r.interiorRating)', 'interior')
      .addSelect('COUNT(*)', 'count')
      .groupBy('r.placeId');
    if (placeId) q.where('r.placeId = :placeId', { placeId });
    const rows = await q.getRawMany();
    return (id: number) => {
      const row = rows.find((x) => x.placeId === id);
      if (!row)
        return {
          food: null,
          service: null,
          interior: null,
          total: null,
          reviewsCount: 0,
        };
      const [f, s, i] = [
        Number(row.food),
        Number(row.service),
        Number(row.interior),
      ];
      return {
        food: round(f),
        service: round(s),
        interior: round(i),
        total: round((f + s + i) / 3),
        reviewsCount: Number(row.count),
      };
    };
  }
  async findByPlace(placeId: number) {
    const list = await this.reviews.find({
      where: { placeId },
      relations: { user: true },
      order: { createdAt: 'DESC' },
    });
    return list.map(({ user, ...r }) => ({ ...r, author: user.username }));
  }
  async create(placeId: number, dto: CreateReviewDto, userId: number) {
    if (!(await this.places.existsBy({ id: placeId })))
      throw new NotFoundException();
    return this.reviews.save({ ...dto, placeId, userId });
  }

  async remove(id: number) {
    if (!(await this.reviews.delete(id)).affected) {
      throw new NotFoundException('Отзыв не найден');
    }
  }
}
