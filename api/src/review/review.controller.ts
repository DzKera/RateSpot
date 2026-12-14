import {
  Body,
  Controller,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard, type AuthRequest } from '../auth/guard/auth.guard.js';
import { CreateReviewDto } from './dto/create-review.dto.js';
import { ReviewsService } from './review.service.js';

@Controller()
export class ReviewsController {
  constructor(private service: ReviewsService) {}
  @Post('places/:id/reviews')
  @UseGuards(AuthGuard)
  create(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: CreateReviewDto,
    @Req() req: AuthRequest,
  ) {
    return this.service.create(id, dto, req.user.id);
  }
}
