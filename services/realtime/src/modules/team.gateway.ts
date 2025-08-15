import { WebSocketGateway, WebSocketServer } from '@nestjs/websockets';
import { Server } from 'ws';
@WebSocketGateway({ path: '/ws/team', cors: { origin: '*' } })
export class TeamGateway {
  @WebSocketServer() server!: Server;
  broadcast(event: string, payload: any) {
    const msg = JSON.stringify({ event, payload });
    this.server?.clients?.forEach((c: any) => c.send(msg));
  }
}
