import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TemasCitacoesPage } from './temas-citacoes.page';

const routes: Routes = [
  {
    path: '',
    component: TemasCitacoesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TemasCitacoesPageRoutingModule {}
