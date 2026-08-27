import { Injectable } from "@angular/core";
import * as CryptoJS from 'crypto-js';

@Injectable({
    providedIn: 'root'
})
export class AuthService {

    //Nome que iremos usar para gravar os dados no navegador
    private key = 'dados-usuario';
    private secret = 'cotiinformatica-webusuarios';

    //Método para gravar os dados do usuário autenticado no navegador
    salvarUsuario(usuario: any) {

        //Serializar os dados do usuário em formato JSON
        const json = JSON.stringify(usuario);

        //Criptografar o json antes de grava-lo na localstorage
        const criptografia = CryptoJS.AES.encrypt(
            json,
            this.secret            
        ).toString();

        //Salvar os dados no navegador
        localStorage.setItem(this.key, criptografia);
    }

    //Método para verificar se o usuário está autenticado
    usuarioAutenticado() : boolean {
        //Lendo os dados do usuário autenticado na localstorage
        const dados = localStorage.getItem(this.key);
        //Verificando se algum dado foi obtido
        if(dados != null) 
            return true; //Sim! Existe um usuário autenticado
        else
            return false; //Não! Não existe um usuário autenticado
    }   
    
    //Método para retornar os dados do usuário autenticado
    obterUsuario() : any {
        //Lendo os dados do usuário autenticado na localstorage
        const criptografia = localStorage.getItem(this.key) as string;

        //Descriptografar os dados do usuário
        const bytes = CryptoJS.AES.decrypt(
            criptografia,
            this.secret
        );

        //Convertendo os dados novamente em texto json
        const usuario = bytes.toString(CryptoJS.enc.Utf8);

        //Retornar os dados
        return JSON.parse(usuario);
    }

    //Método para apagar os dados do usuário autenticado
    apagarUsuario() {
        //Remover os dados gravados na localstorage
        localStorage.removeItem(this.key);
    }

}

