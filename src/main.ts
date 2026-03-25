import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors({
    origin: '*', // Permite cualquier origen
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Métodos permitidos
  });

  const configService = app.get(ConfigService);
  const port = configService.get('port');

  console.log(`🚀 Servidor listo en el puerto: ${port}`);

  //Activamos las validaciones globales
  app.useGlobalPipes(
    new ValidationPipe({
      transform: true, // Esto permite que @Type(() => Number) funcione
      whitelist: true, // Elimina datos basura que el usuario envíe y no estén en el DTO
    }),
  );
  await app.listen(port);
}
bootstrap();
