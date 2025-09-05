import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { CommonModule } from '@angular/common';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-cadastrar-categorias',
  imports: [
    Navbar,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './cadastrar-categorias.html',
  styleUrl: './cadastrar-categorias.css'
})
export class CadastrarCategorias {

  //Atributos
  mensagemSucesso = signal('');
  mensagemErro = signal('');

  //Injeções de dependência
  http = inject(HttpClient);

  //formulário
  form = new FormGroup({
    nome: new FormControl('', [Validators.required, Validators.minLength(8)])
  });

  onSubmit() {

    this.mensagemSucesso.set('');
    this.mensagemErro.set('');

    const auth = sessionStorage.getItem('auth');
    const decrypted = CryptoJS.AES.decrypt(auth as string, 'auth').toString(CryptoJS.enc.Utf8);
    const usuario = JSON.parse(decrypted);

    const headers = {
      Authorization: `Bearer ${usuario.token}`
    };

    this.http.post('http://localhost:8084/api/v1/categorias', this.form.value, { headers })
      .subscribe({
        next: () => {
          this.mensagemSucesso.set(`Categoria ${this.form.value.nome} cadastrada com sucesso!`);
          this.form.reset();
        },
        error: () => {
          this.mensagemErro.set('Falha ao cadastrar categoria!');
        }
      });
  }
}
