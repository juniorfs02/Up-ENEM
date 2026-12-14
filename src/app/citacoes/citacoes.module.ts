import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';

import { CitacoesPageRoutingModule } from './citacoes-routing.module';

import { CitacoesPage } from './citacoes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    CitacoesPageRoutingModule
  ],
  declarations: [CitacoesPage]
})
export class CitacoesPageModule {}
