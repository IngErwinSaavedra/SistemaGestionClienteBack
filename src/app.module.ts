import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TrackingModule } from './modules/tracking/tracking.module';
import { UsersModule } from './modules/users/users.module';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { ClientsModule } from './modules/clients/clients.module';
import { DpaModule } from './modules/dpa/dpa.module';
import { RolesModule } from './modules/roles/roles.module';
import { OrdersModule } from './modules/orders/orders.module';
import { RoutesModule } from './modules/routes/routes.module';
import { TrackingGateway } from './modules/tracking/tracking.gateway';

@Module({
  imports: [
    TrackingModule,
    TrackingGateway,
    UsersModule,
    DatabaseModule,
    AuthModule,
    ClientsModule,
    DpaModule,
    RolesModule,
    OrdersModule,
    RoutesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
