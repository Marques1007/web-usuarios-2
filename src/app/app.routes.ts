import { Routes } from '@angular/router';
import { AutenticarUsuario } from './autenticar-usuario/autenticar-usuario';
import { CriarUsuario } from './criar-usuario/criar-usuario';
import { PainelPrincipal } from './painel-principal/painel-principal';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
{
    path: 'autenticar-usuario',
    component: AutenticarUsuario
},
{
    path: 'criar-usuario',
    component: CriarUsuario
},
{
    path: 'painel-principal',
    component: PainelPrincipal,
    canActivate: [authGuard]
},
{
    path: '',pathMatch: 'full', //rota raiz
    redirectTo: '/autenticar-usuario' //redirecionando
}

];
