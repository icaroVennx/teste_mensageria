import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import {FormsModule} from '@angular/forms';
import { MensagensComponent } from '../mensagens/mensagens.component';
@Component({
  selector: 'app-principal',
  imports: [FormsModule,CommonModule,MensagensComponent],
  templateUrl: './principal.component.html',
  styleUrl: './principal.component.scss'
})
export class PrincipalComponent {
  mensagem = '';
  resposta = '';

  constructor(private http: HttpClient) {}

    enviar() {
    this.http.post('http://localhost:3000/api/messages', { message: this.mensagem })
      .subscribe({
        next: (res: any) => this.resposta = res.message,
        error: err => console.error(err)
      });
  }
}
