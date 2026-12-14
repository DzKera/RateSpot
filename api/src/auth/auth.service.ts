import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import { Repository } from 'typeorm';
import { User } from '../users/entities/user.entity.js';
import { UsersService } from '../users/users.service.js';
import { AuthDto } from './dto/auth.dto.js';
import { Session } from './entities/session.entity.js';

@Injectable()
export class AuthService {
  constructor(
    private users: UsersService,
    @InjectRepository(Session) private sessions: Repository<Session>,
  ) {}

  async register({ username, password }: AuthDto) {
    if (await this.users.findByName(username))
      throw new BadRequestException({ errors: { username: 'Имя уже занято' } });
    return this.users.create(username, await bcrypt.hash(password, 10));
  }

  async login({ username, password }: AuthDto) {
    const user = await this.users.findByName(username);
    if (!user || !(await bcrypt.compare(password, user.passwordHash)))
      throw new BadRequestException({
        errors: { password: 'Неверное имя или пароль' },
      });
    return user;
  }

  async createSession(user: User) {
    const token = randomBytes(32).toString('hex');
    await this.sessions.save({ token, user });
    return token;
  }
  
  logout(token: string) {
    return this.sessions.delete({ token });
  }
}
