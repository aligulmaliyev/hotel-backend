import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';

import { AppModule } from './app.module';
import { ClusterService } from './common/services/cluster.service';
import { configureCors } from './common/config/cors.config';
import { setupSwagger } from './common/config/swagger.config';

async function createApp() {
  const app = await NestFactory.create(AppModule, {});

  configureCors(app);

  app.use(
    helmet({
      crossOriginResourcePolicy: false,
      crossOriginOpenerPolicy: { policy: 'same-origin' },
      referrerPolicy: { policy: 'no-referrer' },
      contentSecurityPolicy:
        (process.env.MODE ?? '').toUpperCase() === 'PROD' ? true : false,
      hsts: ['PROD', 'TEST'].includes((process.env.MODE ?? '').toUpperCase())
        ? { maxAge: 31536000, includeSubDomains: true, preload: true }
        : false,
    }),
  );

  app.setGlobalPrefix('v1/api');

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  if (process.env.MODE !== 'PROD') {
    setupSwagger(app);
  }

  return app;
}

async function bootstrap() {
  const app = await createApp();

  const configService = app.get(ConfigService);
  const port = Number(configService.get<string>('PORT') ?? '3000');

  await app.listen(port);
  console.log(`🚀 App is running on http://localhost:${port}`);
}

bootstrap()

// ClusterService.clusterize(bootstrap);