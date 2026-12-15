import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import helmet from 'helmet';
import { AppModule } from './app.module.js';
async function bootstrap() {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);
    app.use(helmet());
    app.use((_req, res, next) => {
        res.setHeader('Cache-Control', 'private, no-store, no-cache, must-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Vary', 'Authorization, Cookie');
        next();
    });
    app.useGlobalPipes(new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
    }));
    const webAppOrigin = configService.get('WEB_APP_ORIGIN');
    if (webAppOrigin) {
        app.enableCors({
            origin: webAppOrigin,
            credentials: true,
        });
    }
    const port = Number(configService.get('PORT') ?? 4000);
    await app.listen(port);
}
await bootstrap();
//# sourceMappingURL=main.js.map