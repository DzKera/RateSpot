import { BadRequestException } from '@nestjs/common';
import { randomUUID } from 'crypto';
import { diskStorage } from 'multer';
const types: Record<string, string> = {
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
};

export const imageUpload = {
  storage: diskStorage({
    destination: 'uploads',
    filename: (_req, file, cb) => cb(null, randomUUID() + types[file.mimetype]),
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (
    _req: unknown,
    file: { mimetype: string },
    cb: (e: Error | null, ok: boolean) => void,
  ) =>
    types[file.mimetype]
      ? cb(null, true)
      : cb(
          new BadRequestException({
            errors: { image: 'Только JPG, PNG, WEBP' },
          }),
          false,
        ),
};
