import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-criar-usuario',
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule
  ],
  templateUrl: './criar-usuario.html',
  styleUrl: './criar-usuario.css',
})
export class CriarUsuario {

    //Variáveis do tipo Signals
    mensagemSucesso = signal('');
    mensagemErro = signal('');
    errosValidacao = signal<string[]>([]);

    //Instanciando o HttpClient
    private http = inject(HttpClient);

    //Estrutura do formulário
    formulario = new FormGroup({
      nome : new FormControl(''),
      email : new FormControl(''),
      senha : new FormControl(''),
      senhaConfirmacao : new FormControl('')
    });

    //Função executada quando clicarmos no botão de submit do formulário
    criarUsuario() {

      //limpar as mensagens
      this.mensagemSucesso.set('');
      this.mensagemErro.set('');
      this.errosValidacao.set([]);

      //verificar se as senhas estão diferentes
      if(this.formulario.get('senha')?.value != this.formulario.get('senhaConfirmacao')?.value) {
        this.mensagemErro.set('Senhas não conferem, por favor verifique.');
        return; //finalizar o método
      }

      //Enviando a requisição para a API de usuários
      this.http.post('http://localhost:8082/api/v1/usuarios/criar', this.formulario.value)
        .subscribe({ //aguardando o retorno da API
          next: (data: any) => { //retorno de sucesso
            this.mensagemSucesso.set(data.mensagem);
            this.formulario.reset();
          },
          error: (e) => { //retorno de erro
            switch(e.status) {
              case 400:
                this.errosValidacao.set(e.error);
                break;
              case 409:
                this.mensagemErro.set(e.error);
                break;
              case 500:
                this.mensagemErro.set(e.error);
                break;
            }
          }
        });
    }
}
