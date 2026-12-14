import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { AuthenticationService } from './authentication.service';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class RedacaoGuard implements CanActivate {
  constructor(private authService: AuthenticationService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.authService.sessaoUsuario().then((user) => {
      if (user) {
        // Verifique se o usuário tem acesso à 'redacao' usando sua lógica de verificação
        return this.authService.hasAccessToRedacao(user.uid).then((hasAccess) => {
          if (hasAccess) {
            return true; // Acesso permitido
          } else {
            // Redirecione o usuário para a página 'loja' se não tiver acesso
            return this.router.createUrlTree(['/loja']);
          }
        });
      } else {
        // Redirecione o usuário para a página de login se não estiver autenticado
        return this.router.createUrlTree(['/login']);
      }
    });
  }
}
