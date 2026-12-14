import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { CreatePlaceDto } from './dto/create-place.dto.js';
import { Place } from './entities/place.entity.js';

@Injectable()
export class PlacesService {
  constructor(@InjectRepository(Place) private places: Repository<Place>) {}
  findAll() {
    return this.places.find({ order: { createdAt: 'DESC' } });
  }
  async findOne(id: number) {
    const place = await this.places.findOneBy({ id });
    if (!place) throw new NotFoundException();
    return place;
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
