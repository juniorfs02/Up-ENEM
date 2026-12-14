import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { RedacoesPage } from './redacoes.page';

const routes: Routes = [{ path: '', component: RedacoesPage }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class RedacoesPageRoutingModule {}
