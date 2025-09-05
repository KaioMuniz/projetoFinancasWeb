import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import * as CryptoJS from 'crypto-js';

@Component({
  selector: 'app-navbar',
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css'
})
export class Navbar {

  //Atributos
  nomeUsuario = signal('');
  emailUsuario = signal('');

  //Função executada ao abrir um componente
  ngOnInit() {

    //Capturar os dados do usuário autenticado na sessão
    const auth = sessionStorage.getItem('auth');

    //Descriptografar os dados
    if (auth) {
      const bytes = CryptoJS.AES.decrypt(auth, 'auth');
      const decryptedData = bytes.toString(CryptoJS.enc.Utf8);
      const usuario = JSON.parse(decryptedData);

      //guardar os dados do usuário autenticado
      this.nomeUsuario.set(usuario.nome);
      this.emailUsuario.set(usuario.email);
    }
  }

  //Função para fazer o logout do usuário
  logout() {
    if (confirm('Deseja realmente sair do sistema?')) {
      //apagar os dados gravados na sessão
      sessionStorage.removeItem('auth');
      //redirecionar de volta para a página inicial do projeto
      location.href = '/';
    }
  }

}
