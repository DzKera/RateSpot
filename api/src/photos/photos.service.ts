import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Place } from '../places/entities/place.entity.js';
import { Photo } from './entities/photo.entity.js';

@Injectable()
export class PhotosService {
  constructor(
    @InjectRepository(Photo) private photos: Repository<Photo>,
    @InjectRepository(Place) private places: Repository<Place>,
  ) {}
  findByPlace(placeId: number) {
    return this.photos.findBy({ placeId });
  }

  async counts() {
    const rows = await this.photos
      .createQueryBuilder('p')
      .select('p.placeId', 'placeId')
      .addSelect('COUNT(*)', 'count')
      .groupBy('p.placeId')
      .getRawMany();
    return (id: number) =>
      Number(rows.find((x) => x.placeId === id)?.count ?? 0);
  }
  async add(
    placeId: number,
    file: Express.Multer.File | undefined,
    userId: number,
  ) {
    if (!file)
      throw new BadRequestException({ errors: { image: 'Выберите фото' } });
    if (!(await this.places.existsBy({ id: placeId })))
      throw new NotFoundException();
    return this.photos.save({ file: file.filename, placeId, userId });
  }

  async remove(id: number) {
    if (!(await this.photos.delete(id)).affected) {
      throw new NotFoundException('Фотография не найдена');
    }
  }
}
