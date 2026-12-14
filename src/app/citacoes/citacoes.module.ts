import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { CitacoesPageRoutingModule } from './citacoes-routing.module';

import { CitacoesPage } from './citacoes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    CitacoesPageRoutingModule
  ],
  declarations: [CitacoesPage]
})
export class CitacoesPageModule {}
