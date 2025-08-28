import { CommonModule } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { SocketService } from '../services/socket.service';
@Component({
  selector: 'app-mensagens',
  imports: [CommonModule],
  templateUrl: './mensagens.component.html',
  styleUrl: './mensagens.component.scss'
})

export class MensagensComponent implements OnInit, OnDestroy {

   mensagensRecebidas: string[] = [];
  constructor(private socket: SocketService) {}

  ngOnInit() {
    this.socket.onMessage((msg: string) => {
      this.mensagensRecebidas.push(msg);
    });

  }

  ngOnDestroy() {
    // if (this.socket) {
    //   this.socket.disconnect();
    // }
  }
}
