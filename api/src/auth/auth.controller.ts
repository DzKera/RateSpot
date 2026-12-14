import {
  Body,
  Controller,
  Get,
  Post,
  Req,
  Res,
  UseGuards,
} from '@nestjs/common';
import type { Request, Response } from 'express';
import { User } from '../users/entities/user.entity.js';
import { AuthService } from './auth.service.js';
import { AuthDto } from './dto/auth.dto.js';
import { AuthGuard, type AuthRequest } from './guard/auth.guard.js';

const view = ({ id, username, role }: User) => ({ id, username, role });

@Controller('auth')
export class AuthController {
  constructor(private auth: AuthService) {}

  private async start(user: User, res: Response) {
    res.cookie('sid', await this.auth.createSession(user), {
      httpOnly: true,
      sameSite: 'lax',
      maxAge: 7 * 86400000,
    });
    return view(user);
  }
  @Post('register')
  async register(
    @Body() dto: AuthDto,
    @Res({ passthrough: true }) res: Response,
  ) {
    return this.start(await this.auth.register(dto), res);
  }
  @Post('login')
  async login(@Body() dto: AuthDto, @Res({ passthrough: true }) res: Response) {
    return this.start(await this.auth.login(dto), res);
  }
  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() req: AuthRequest) {
    return view(req.user);
  }

  @Post('logout')
  async logout(@Req() req: Request, @Res({ passthrough: true }) res: Response) {
    if (req.cookies.sid) await this.auth.logout(req.cookies.sid);
    res.clearCookie('sid');
    return { ok: true };
  }
}
