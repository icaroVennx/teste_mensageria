import { Controller, Get, Post, Body  } from '@nestjs/common';
import { MessagerService } from './messages.service';
@Controller('messages')
export class MessagesController {
  constructor(private readonly messagerService: MessagerService) {}

    @Post()
    async postMessage(@Body() body: {message: string}) {
        await this.messagerService.sendMessage(body.message ?? '');
        return { status: 'ok', message: 'Mensagem enviada para a fila' };
    }

    @Get()
    getMessages() {
        const messages = this.messagerService.getMessages();
        this.messagerService.clearMessages();
        return { messages };
    }
}
