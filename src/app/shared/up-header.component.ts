import { Component, Input } from '@angular/core';

/**
 * Cabeçalho padrão das telas internas: botão de voltar (ou conteúdo em slot="start"),
 * logo ao centro e ação opcional à direita (slot="end"). Estilos em global.scss (.up-header).
 */
@Component({
  selector: 'up-header',
  template: `
    <header class="up-header">
      <div class="up-header__bar">
        <div>
          <a *ngIf="voltar" class="up-icon-btn" [routerLink]="voltar" aria-label="Voltar">
            <ion-icon name="chevron-back-outline" aria-hidden="true"></ion-icon>
          </a>
          <ng-content select="[slot=start]"></ng-content>
        </div>
        <img class="up-header__logo" src="assets/img/logoi.png" alt="UpENEM" />
        <div class="up-header__end"><ng-content select="[slot=end]"></ng-content></div>
      </div>
    </header>
  `,
})
export class UpHeaderComponent {
  /** Rota do botão de voltar. Sem valor, o botão não aparece. */
  @Input() voltar: string | null = null;
}
