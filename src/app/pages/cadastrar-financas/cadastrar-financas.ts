import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-cadastrar-financas',
  imports: [
    Navbar,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './cadastrar-financas.html',
  styleUrl: './cadastrar-financas.css'
})
export class CadastrarFinancas {

  mensagemSucesso = signal('');
  mensagemErro = signal('');

  http = inject(HttpClient);

  categorias = signal<any[]>([]);

  form = new FormGroup({
    nome: new FormControl('', [Validators.required]),
    data: new FormControl('', [Validators.required]),
    valor: new FormControl('', [Validators.required]),
    tipo: new FormControl('', [Validators.required]),
    categoriaId: new FormControl('', [Validators.required])
  });

  ngOnInit() {

    const auth = sessionStorage.getItem('auth');
    const decrypted = CryptoJS.AES.decrypt(auth as string, 'auth').toString(CryptoJS.enc.Utf8);
    const usuario = JSON.parse(decrypted);

    const headers = {
      Authorization: `Bearer ${usuario.token}`
    };

    this.http.get('http://localhost:8084/api/v1/categorias', { headers })
      .subscribe({
        next: (response) => {
          this.categorias.set(response as any[]);
        },
        error: () => {
          this.mensagemErro.set('Falha ao carregar categorias!');
        }
      });
  }

  onSubmit() {

    this.mensagemSucesso.set('');
    this.mensagemErro.set('');

    const auth = sessionStorage.getItem('auth');
    const decrypted = CryptoJS.AES.decrypt(auth as string, 'auth').toString(CryptoJS.enc.Utf8);
    const usuario = JSON.parse(decrypted);

    const headers = {
      Authorization: `Bearer ${usuario.token}`
    };

    this.http.post('http://localhost:8084/api/v1/movimentacoes', this.form.value, {headers})
      .subscribe({
        next: (response: any) => {
          this.mensagemSucesso.set(`Movimentação ${response.nome} cadastrada com sucesso!`);
          this.form.reset();
        },
        error: () => {
          this.mensagemErro.set('Falha ao cadastrar movimentação!');
        }
      })
  }

}
