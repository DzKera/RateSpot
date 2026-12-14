import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Post,
  Req,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard, type AuthRequest } from '../auth/guard/auth.guard.js';
import { imageUpload } from '../common/upload.js';
import { CreatePlaceDto } from './dto/create-place.dto.js';
import { PlacesService } from './places.service.js';
import { AdminGuard } from '../auth/guard/admin.guard.js';

@Controller('places')
export class PlacesController {
  constructor(private service: PlacesService) {}
  @Get() findAll() {
    return this.service.findAll();
  }
  @Get(':id') findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('image', imageUpload))
  create(
    @Body() dto: CreatePlaceDto,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: AuthRequest,
  ) {
    return this.service.create(dto, file, req.user.id);
  }

  @Delete(':id')
  @UseGuards(AuthGuard, AdminGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
