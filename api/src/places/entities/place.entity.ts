import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  type Relation,
} from 'typeorm';
import { User } from '../../users/entities/user.entity.js';

@Entity('places')
export class Place {
  @PrimaryGeneratedColumn() id: number;
  @Column()
  title: string;

  @Column('text')
  description: string;

  @Column()
  image: string;

  @Column()
  userId: number;

  @ManyToOne(() => User) user: Relation<User>;
  @CreateDateColumn() createdAt: Date;
}
