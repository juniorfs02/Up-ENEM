import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';

import { TemasCitacoesPageRoutingModule } from './temas-citacoes-routing.module';

import { TemasCitacoesPage } from './temas-citacoes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    TemasCitacoesPageRoutingModule
  ],
  declarations: [TemasCitacoesPage]
})
export class TemasCitacoesPageModule {}
