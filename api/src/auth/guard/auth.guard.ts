import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import type { Request } from 'express';
import { Repository } from 'typeorm';
import { User } from '../../users/entities/user.entity.js';
import { Session } from '../entities/session.entity.js';

export type AuthRequest = Request & { user: User };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(
    @InjectRepository(Session) private sessions: Repository<Session>,
  ) {}
  async canActivate(ctx: ExecutionContext) {
    const req = ctx.switchToHttp().getRequest<AuthRequest>();
    const token = req.cookies?.sid;
    const session =
      token &&
      (await this.sessions.findOne({
        where: { token },
        relations: { user: true },
      }));
    if (!session) throw new UnauthorizedException('Войдите в аккаунт');
    req.user = session.user;
    return true;
  }
}
