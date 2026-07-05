import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Autorise le frontend (Vite, autre port) à appeler l'API
  app.enableCors({
    origin: true,
    credentials: true,
  });

  // Valide et nettoie automatiquement les DTO (bookings, movies, rooms, showtimes...)
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  await app.listen(process.env.PORT ?? 3002);
}
bootstrap();
