import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { ConfigService } from '@nestjs/config';

export const typeOrmConfig = (
  configService: ConfigService,
): TypeOrmModuleOptions => {
  const host = configService.get<string>('DB_HOST') ?? 'localhost';
  const portString = configService.get<string>('DB_PORT') ?? '5432';
  const username = configService.get<string>('DB_USER') ?? 'postgres';
  const password = configService.get<string>('DB_PASSWORD') ?? '';
  const database = configService.get<string>('DB_NAME') ?? 'mydb';

  const port = Number(portString); // ← ✔ string seguro convertido a number

  return {
    type: 'postgres',
    host,
    port,
    username,
    password,
    database,
    autoLoadEntities: true,
    entities: [__dirname + '/../**/*.entity{.ts,.js}'],
    synchronize: true,
  };
};
