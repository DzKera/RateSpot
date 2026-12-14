import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Place } from '../../places/entities/place.entity.js';
import { User } from '../../users/entities/user.entity.js';

@Entity('reviews')
export class Review {
  @PrimaryGeneratedColumn() id: number;
  @Column('text')
  text: string;

  @Column()
  foodRating: number;

  @Column()
  serviceRating: number;

  @Column()
  interiorRating: number;

  @Column()
  placeId: number;

  @ManyToOne(() => Place, { onDelete: 'CASCADE' }) place: Relation<Place>;

  @Column()
  userId: number;

  @ManyToOne(() => User) user: Relation<User>;

  @CreateDateColumn()
  createdAt: Date;
}
