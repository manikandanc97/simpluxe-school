import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  const configService = app.get(ConfigService);

  app.use(helmet());
  app.use(
    (
      _req: unknown,
      res: { setHeader: (name: string, value: string) => void },
      next: () => void,
    ) => {
      res.setHeader(
        'Cache-Control',
        'private, no-store, no-cache, must-revalidate',
      );
      res.setHeader('Pragma', 'no-cache');
      res.setHeader('Vary', 'Authorization, Cookie');
      next();
    },
  );
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  const webAppOrigin = configService.get<string>('WEB_APP_ORIGIN');
  if (webAppOrigin) {
    app.enableCors({
      origin: webAppOrigin,
      credentials: true,
    });
  }

  const port = Number(configService.get<string>('PORT') ?? 4000);
  await app.listen(port);
}
await bootstrap();
