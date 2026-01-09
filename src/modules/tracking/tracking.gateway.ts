import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  MessageBody,
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { Logger } from '@nestjs/common';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class TrackingGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  private readonly logger = new Logger(TrackingGateway.name);

  @WebSocketServer()
  server: Server;

  afterInit(server: Server) {
    this.logger.log('✅ Gateway de Rastreo Inicializado');
  }

  handleConnection(client: Socket) {
    this.logger.log(`📱 Cliente conectado: ${client.id}`);
  }

  handleDisconnect(client: Socket) {
    this.logger.log(`❌ Cliente desconectado: ${client.id}`);
  }

  @SubscribeMessage('driverLocation')
  handleLocationUpdate(@MessageBody() data: any) {
    this.logger.log(`📍 Ubicación recibida del driver ${data.driverId}`);
    this.server.emit(`driver:${data.driverId}`, data);
    return { ok: true };
  }
}
