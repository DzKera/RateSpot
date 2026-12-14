import { NestFactory } from '@nestjs/core';
import { BadRequestException, ValidationPipe } from '@nestjs/common';
import cookieParser from 'cookie-parser';
import { AppModule, ObserveInstrument } from './app.module.js';
import type { NestExpressApplication } from '@nestjs/platform-express';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule, {
    instrument: ObserveInstrument,
  });

  app.useStaticAssets('uploads', { prefix: '/api/uploads/' });
  app.use(cookieParser());
  app.setGlobalPrefix('api');
  app.enableCors({
    origin: process.env.WEB_ORIGIN ?? 'http://localhost:3000',
    credentials: true,
  });
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      exceptionFactory: (list) =>
        new BadRequestException({
          errors: Object.fromEntries(
            list.map((e) => [
              e.property,
              Object.values(e.constraints ?? {})[0],
            ]),
          ),
        }),
    }),
  );
  await app.listen(process.env.PORT ?? 8000);
}

bootstrap();
