import { Component, inject, signal } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpHandler, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-painel-principal',
  imports: [
    CommonModule
  ],
  templateUrl: './painel-principal.html',
  styleUrl: './painel-principal.css',
})
export class PainelPrincipal {


//instanciar a classe de serviço
private authService = inject(AuthService);

//instanciando biblioteca httpcliente
private http = inject(HttpClient);

//variaveis apra armazernar os dados do usuario autenticado
nomeUsuario = signal('');
emailUsuario = signal('');
perfilUsuario = signal('');


//funcao executada quando a pagina ou componente é aberto
ngOnInit() {

  //capturar o usuario que estiver autenticado
  const usuario = this.authService.obterUsuario();

  //preencher os dados do ususario
  //this.nomeUsuario.set(usuario.nome);
  //this.emailUsuario.set(usuario.email);
  //this.perfilUsuario.set(usuario.perfil);

  //configurar o envio do token para o usuario
  const headers = new HttpHeaders({
    "Authorization": 'Bearer ' + usuario.token
  });

  //consultar os dados do usuario la na API
  this.http.get('http://localhost:8082/api/v1/usuarios/obter-dados', { headers })
  .subscribe({//aguardando o retorno lá da api
    next: (dados: any) => {
      // console.log(dados);
      this.nomeUsuario.set(dados.nome);
      this.emailUsuario.set(dados.email);
      this.perfilUsuario.set(dados.perfil);
    },
  error: (e) => {
    console.log(e.error);
    }
  });

}

//funcao para fazer o logout do usuario
logout() {

if(confirm('Deseja realmente sair do sistema?')) {
  //apagar os dados do usuario salvo no navegador
  this.authService.apagarUsuario();
  //redirecionar para a pagina incial
  location.href = '/';

}



}


}
