import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePlaceDto } from './dto/create-place.dto.js';
import { Place } from './entities/place.entity.js';
import { ReviewsService } from '../review/review.service.js';

@Injectable()
export class PlacesService {
  constructor(
    @InjectRepository(Place) private places: Repository<Place>,
    private reviews: ReviewsService,
  ) {}
  async findAll() {
    const list = await this.places.find({ order: { createdAt: 'DESC' } });
    const rating = await this.reviews.ratings();
    return list.map((p) => ({ ...p, ...rating(p.id) }));
  }
  
  async findOne(id: number) {
    const place = await this.places.findOneBy({ id });
    if (!place) throw new NotFoundException();
    const rating = await this.reviews.ratings(id);
    return {
      ...place,
      ...rating(id),
      reviews: await this.reviews.findByPlace(id),
    };
  }

  create(
    { title, description }: CreatePlaceDto,
    file: Express.Multer.File | undefined,
    userId: number,
  ) {
    if (!file)
      throw new BadRequestException({ errors: { image: 'Добавьте фото' } });
    return this.places.save({
      title,
      description,
      image: file.filename,
      userId,
    });
  }
}
