import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { Place } from '../../places/entities/place.entity.js';
import { User } from '../../users/entities/user.entity.js';

@Entity('photos')
export class Photo {
  @PrimaryGeneratedColumn() id: number;
  @Column() 
  file: string;

  @Column() 
  placeId: number;

  @ManyToOne(() => Place, { onDelete: 'CASCADE' }) place: Relation<Place>;
  @Column() 
  userId: number;
  
  @ManyToOne(() => User) user: Relation<User>;
}
