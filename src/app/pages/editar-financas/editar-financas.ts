import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { Navbar } from '../../shared/navbar/navbar';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import * as CryptoJS from 'crypto-js';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-cadastrar-financas',
  imports: [
    Navbar,
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './editar-financas.html',
  styleUrl: './editar-financas.css'
})
export class EditarFinancas {

  mensagemSucesso = signal('');
  mensagemErro = signal('');
  id = signal('');

  http = inject(HttpClient);
  activatedRoute = inject(ActivatedRoute);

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

    this.id.set(this.activatedRoute.snapshot.paramMap.get('id') as string);

    this.http.get('http://localhost:8084/api/v1/movimentacoes/' + this.id(), { headers })
      .subscribe({
        next: (response: any) => {
          //preenchendo o form com os dados da movimentação
          this.form.setValue({
            nome: response.nome,
            data: `${response.data[0]}-${String(response.data[1]).padStart(2, '0')}-${String(response.data[2]).padStart(2, '0')}`,
            valor: response.valor,
            tipo: response.tipo,
            categoriaId: response.categoriaId
          });
        },
        error: () => {
          this.mensagemErro.set('Falha ao obter movimentação!');
        }
      });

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

    this.http.put('http://localhost:8084/api/v1/movimentacoes/' + this.id(), this.form.value, { headers })
      .subscribe({
        next: (response: any) => {
          this.mensagemSucesso.set(`Movimentação ${response.nome} atualizada com sucesso!`);
        },
        error: () => {
          this.mensagemErro.set('Falha ao atualizar movimentação!');
        }
      })
  }
}
