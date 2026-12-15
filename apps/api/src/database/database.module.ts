import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { DATABASE_CONFIG, loadDatabaseConfig } from './database.config.js';
import { PrismaService } from './prisma.service.js';

@Global()
@Module({
  providers: [
    {
      provide: DATABASE_CONFIG,
      inject: [ConfigService],
      useFactory: (configService: ConfigService) =>
        loadDatabaseConfig(configService),
    },
    PrismaService,
  ],
  exports: [DATABASE_CONFIG, PrismaService],
})
export class DatabaseModule {}
