import { Injectable } from '@nestjs/common';
import { User } from './entities/user.entity.js';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
@Injectable()
export class UsersService {
  constructor(@InjectRepository(User) private repo: Repository<User>) {}
  findByName(username: string) {
    return this.repo.findOneBy({ username });
  }
  create(username: string, passwordHash: string) {
    return this.repo.save({ username, passwordHash, role: 'user' as const });
  }
}
