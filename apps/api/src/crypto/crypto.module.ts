import { Global, Module } from '@nestjs/common';
import { CRYPTO_CONFIG, loadCryptoConfig } from './crypto.config.js';
import { EncryptionService } from './encryption.service.js';

@Global()
@Module({
  providers: [
    {
      provide: CRYPTO_CONFIG,
      useFactory: () => loadCryptoConfig(process.env),
    },
    EncryptionService,
  ],
  exports: [CRYPTO_CONFIG, EncryptionService],
})
export class CryptoModule {}
