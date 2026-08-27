import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {

//instanciando a classes
const service = inject(AuthService);
const router = inject(Router);



//verificando se o usuario esta autenticado
if (service.usuarioAutenticado()) {
  return true;
}
else {
  //redirecionar para a pagina de login do sistema pagina de autenticacao
  return router.createUrlTree(['/autenticar-usuario']);
}

};
