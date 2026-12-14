import { Entity, ManyToOne, PrimaryColumn, type Relation } from 'typeorm';
import { User } from '../../users/entities/user.entity.js';

@Entity('sessions')
export class Session {
  @PrimaryColumn({ length: 64 }) token: string;
  @ManyToOne(() => User, { onDelete: 'CASCADE', nullable: false })
  user: Relation<User>;
}
