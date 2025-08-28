import { Module } from '@nestjs/common';
import { MessagerService } from './messages.service';
import { MessagesController } from './messages.controller';
import { EventGateway } from 'src/socket/event.gateway';

@Module({
  imports:[EventGateway],
  providers: [MessagerService],
  exports: [MessagerService],
  controllers: [MessagesController],
})
export class MessagerModule {}
