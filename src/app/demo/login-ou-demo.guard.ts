import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthenticationService } from '../authentication.service';
import { DemoService } from './demo.service';

/** Libera a rota para quem está logado ou na demonstração; os demais vão para a tela inicial. */
export const loginOuDemo: CanActivateFn = async () => {
  const router = inject(Router);
  const auth = inject(AuthenticationService);
  if (inject(DemoService).ativo) {
    return true;
  }
  return (await auth.sessaoUsuario()) ? true : router.createUrlTree(['/landing']);
};
