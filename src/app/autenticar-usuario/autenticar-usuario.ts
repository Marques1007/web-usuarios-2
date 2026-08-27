import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms'
import { HttpBackend, HttpClient } from '@angular/common/http';
import { AuthService } from '../services/auth.service';

@Component({
  selector: 'app-autenticar-usuario',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './autenticar-usuario.html',
  styleUrl: './autenticar-usuario.css',
})
export class AutenticarUsuario {

  //mensagens 
      mensagemErro = signal('');
      errosValidacao = signal<string[]>([]);
  
  //instanciando HTTPclient conexacao com o backend
  private http = inject(HttpClient);

  //instanciando a classe authservice
  private authService = inject(AuthService);


  //Criando o formulário para capturar os campos
  formulario = new FormGroup({
    email: new FormControl(''), //campo 'email'
    senha: new FormControl('')  //campo 'senha'
  });

  //Função para executar o SUBMIT do formulário
  autenticarUsuario() {
    // console.log(this.formulario.value);
    //fazendo uma requiscao HTTp post para o endpoint da autencacao da API
    this.http.post('http://localhost:8082/api/v1/usuarios/autenticar', this.formulario.value)
    .subscribe({ //aguardando a resposta
      next: (data: any) => { //capturando resposta de sucesso
          //console.log(data);
          //salvar os dados do usuasrio no navegador
          this.authService.salvarUsuario(data);
          //redirecionar o usuario para apagina princpal do sistema
            location.href  = '/painel-principal';

      },
      error: (e) => { //capturando resposta de erro
          // console.log(e.error);
           switch(e.status) {
              case 400:
                this.errosValidacao.set(e.error);
                break;
              case 401:
                this.mensagemErro.set(e.error);
                break;
              case 500:
                this.mensagemErro.set(e.error);
                break;
            }          
      }
    
    })
  }
}