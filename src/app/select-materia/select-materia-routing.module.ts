import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { SelectMateriaPage } from './select-materia.page';

const routes: Routes = [
  {
    path: '',
    component: SelectMateriaPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SelectMateriaPageRoutingModule {}
