import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('users')
export class User {
  @PrimaryGeneratedColumn() 
  id: number;

  @Column({ unique: true, length: 30 }) username: string;
  @Column() passwordHash: string;
  @Column({ type: 'enum', enum: ['user', 'admin'], default: 'user' }) 
  role: 'user' | 'admin';
}
