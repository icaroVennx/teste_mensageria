import { Injectable, OnModuleInit, OnModuleDestroy } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { connect, Connection, Channel } from 'amqplib';
import { EventGateway } from '../socket/event.gateway';

@Injectable()
export class MessagerService implements OnModuleInit, OnModuleDestroy {
  private connection: Connection;
  private channel: Channel;
  private readonly queue = 'minha-fila';
  private messages: string[] = [];

  constructor(private readonly configService: ConfigService, private readonly gateway: EventGateway) {}

  async onModuleInit() {

    const user = this.configService.get<string>('RABBITMQ_USER');
    const pass = this.configService.get<string>('RABBITMQ_PASS');
    const host = this.configService.get<string>('RABBITMQ_HOST', 'rabbitmq');
    const port = this.configService.get<string>('RABBITMQ_PORT', '5672');
    const url = `amqp://${user}:${pass}@${host}:${port}`;

    this.connection = await connect(url);
    this.channel = await this.connection.createChannel();

    await this.channel.assertQueue(this.queue, { durable: true });

    this.channel.consume(this.queue, async (msg) => {
      if (msg) {
          await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 1000));
          this.messages.push(msg.content.toString());
          this.gateway.broadcastNovaMensagem({ mensagem: msg, origem: 'producer' });
          this.channel.ack(msg);
      }
    });
  }

  getMessages() {
    return this.messages;
  }

  clearMessages() {
    this.messages = [];
  }
  async sendMessage(message: string) {
    if (!this.channel) throw new Error('RabbitMQ não conectado');
    this.channel.sendToQueue(this.queue, Buffer.from(message), { persistent: true });
  }
  async onModuleDestroy() {
    await this.channel.close();
    await this.connection.close();
  }
}
