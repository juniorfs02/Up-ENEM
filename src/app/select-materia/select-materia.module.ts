import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';

import { SelectMateriaPageRoutingModule } from './select-materia-routing.module';

import { SelectMateriaPage } from './select-materia.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    SelectMateriaPageRoutingModule
  ],
  declarations: [SelectMateriaPage]
})
export class SelectMateriaPageModule {}
