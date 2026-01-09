import * as dotenv from 'dotenv';
dotenv.config({ debug: true });
console.log('--- EL MOTOR DE NODE HA ARRANCADO ---');
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  try {
    console.log('1. Cargando variables de entorno...');

    console.log('2. Iniciando NestFactory (Creando AppModule)...');
    const app = await NestFactory.create(AppModule);

    console.log('3. Configurando Middlewares (CORS, Pipes)...');
    app.enableCors({
      origin: 'http://localhost:5173',
      methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
      credentials: true,
    });

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        transform: true,
      }),
    );

    const port = process.env.PORT ?? 3000;
    console.log(`4. Intentando escuchar en el puerto ${port}...`);

    await app.listen(port);

    console.log(`🚀 Backend escuchando en http://localhost:${port}`);
  } catch (error) {
    console.error('\n❌ ERROR CRÍTICO AL INICIAR EL SERVIDOR:');
    console.error('-------------------------------------------');
    console.error(error.stack || error);
    console.error('-------------------------------------------');

    process.exit(1);
  }
}

bootstrap();
