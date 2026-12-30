import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { requireEnv } from './require-env.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Pipes must be registered before listen() so they apply to every request.
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );
  app.enableShutdownHooks();

  // Only the React app at FRONTEND_URL may call this API from a browser.
  app.enableCors({ origin: requireEnv('FRONTEND_URL') });

  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();
