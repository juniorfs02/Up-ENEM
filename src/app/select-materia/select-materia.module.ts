import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { SelectMateriaPageRoutingModule } from './select-materia-routing.module';

import { SelectMateriaPage } from './select-materia.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SelectMateriaPageRoutingModule
  ],
  declarations: [SelectMateriaPage]
})
export class SelectMateriaPageModule {}
