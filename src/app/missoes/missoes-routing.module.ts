import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { MissoesPage } from './missoes.page';

const routes: Routes = [
  {
    path: '',
    component: MissoesPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class MissoesPageRoutingModule {}
