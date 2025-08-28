import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'socket.io';

@WebSocketGateway({
  cors: {
    origin: "*",
    credentials: true,
  },
})
export class EventGateway {
  @WebSocketServer()
  server!: Server;
  broadcastNovaMensagem(payload: { mensagem: string; origem: 'producer' | 'consumer' }) {
    this.server.emit('novaMensagem', payload);
  }
}