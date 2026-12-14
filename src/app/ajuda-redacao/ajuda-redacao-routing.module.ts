import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { AjudaRedacaoPage } from './ajuda-redacao.page';

const routes: Routes = [
  {
    path: '',
    component: AjudaRedacaoPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AjudaRedacaoPageRoutingModule {}
