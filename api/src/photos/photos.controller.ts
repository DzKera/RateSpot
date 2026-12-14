import {
  Controller,
  Delete,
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
import { PhotosService } from './photos.service.js';
import { AdminGuard } from '../auth/guard/admin.guard.js';

@Controller()
export class PhotosController {
  constructor(private service: PhotosService) {}
  @Post('places/:id/photos')
  @UseGuards(AuthGuard)
  @UseInterceptors(FileInterceptor('image', imageUpload))
  add(
    @Param('id', ParseIntPipe) id: number,
    @UploadedFile() file: Express.Multer.File,
    @Req() req: AuthRequest,
  ) {
    return this.service.add(id, file, req.user.id);
  }

  @Delete('photos/:id')
  @UseGuards(AuthGuard, AdminGuard)
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}
