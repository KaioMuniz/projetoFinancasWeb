import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import * as CryptoJS from 'crypto-js';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-consultar-financas',
  imports: [
    Navbar,
    CommonModule,
    RouterLink
  ],
  templateUrl: './consultar-financas.html',
  styleUrl: './consultar-financas.css'
})
export class ConsultarFinancas {

  mensagemSucesso = signal('');
  mensagemErro = signal('');

  movimentacoes = signal<any[]>([]);

  http = inject(HttpClient);

  ngOnInit() {
    const auth = sessionStorage.getItem('auth');
    const decrypted = CryptoJS.AES.decrypt(auth as string, 'auth').toString(CryptoJS.enc.Utf8);
    const usuario = JSON.parse(decrypted);

    const headers = {
      Authorization: `Bearer ${usuario.token}`
    };

    this.http.get('http://localhost:8084/api/v1/movimentacoes', { headers })
      .subscribe({
        next: (response) => {
          this.movimentacoes.set(response as any[]);
        },
        error: () => {
          this.mensagemErro.set('Falha ao carregar categorias!');
        }
      });
  }

  onDelete(movimentacao: any) {
    
    if (confirm(`Deseja realmente excluir a movimentação ${movimentacao.nome}?`)) {

      const auth = sessionStorage.getItem('auth');
      const decrypted = CryptoJS.AES.decrypt(auth as string, 'auth').toString(CryptoJS.enc.Utf8);
      const usuario = JSON.parse(decrypted);

      const headers = {
        Authorization: `Bearer ${usuario.token}`
      };

      this.http.delete('http://localhost:8084/api/v1/movimentacoes/' + movimentacao.id, { headers })
        .subscribe({
          next: () => {
            this.mensagemSucesso.set('Movimentação excluída com sucesso!');
            this.ngOnInit(); // Recarrega as movimentações após exclusão
          },
          error: () => {
            this.mensagemErro.set('Falha ao excluir movimentação!');
          }
        });
    }
  }

  totalEntradas(): number {
    return this.movimentacoes()
      .filter(m => m.tipo === 'ENTRADA')
      .reduce((acc, m) => acc + m.valor, 0);
  }

  totalSaidas(): number {
    return this.movimentacoes()
      .filter(m => m.tipo === 'SAIDA')
      .reduce((acc, m) => acc + m.valor, 0);
  }

  saldo(): number {
    return this.totalEntradas() - this.totalSaidas();
  }
}
