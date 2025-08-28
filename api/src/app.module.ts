import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ConfigModule } from '@nestjs/config';
import { MessagesController } from './messages/messages.controller';
import { MessagerService } from './messages/messages.service';
import { EventGateway } from './socket/event.gateway';
@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
],
  controllers: [AppController, MessagesController],
  providers: [AppService, MessagerService, EventGateway],
})
export class AppModule {}
