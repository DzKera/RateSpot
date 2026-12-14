import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PhotosService } from '../photos/photos.service.js';
import { ReviewsService } from '../review/reviews.service.js';
import { CreatePlaceDto } from './dto/create-place.dto.js';
import { Place } from './entities/place.entity.js';

@Injectable()
export class PlacesService {
  constructor(
    @InjectRepository(Place) private places: Repository<Place>,
    private reviews: ReviewsService,
    private photos: PhotosService,
  ) {}

  async findAll() {
    const list = await this.places.find({ order: { createdAt: 'DESC' } });
    const rating = await this.reviews.ratings();
    const count = await this.photos.counts();
    return list.map((p) => ({
      ...p,
      ...rating(p.id),
      photosCount: count(p.id),
    }));
  }

  async findOne(id: number) {
    const place = await this.places.findOneBy({ id });
    if (!place) throw new NotFoundException();
    const rating = await this.reviews.ratings(id);
    return {
      ...place,
      ...rating(id),
      reviews: await this.reviews.findByPlace(id),
      photos: await this.photos.findByPlace(id),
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

  async remove(id: number) {
    if (!(await this.places.delete(id)).affected) throw new NotFoundException();
  }
}
