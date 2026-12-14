import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';

import { AjudaRedacaoPageRoutingModule } from './ajuda-redacao-routing.module';

import { AjudaRedacaoPage } from './ajuda-redacao.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    AjudaRedacaoPageRoutingModule
  ],
  declarations: [AjudaRedacaoPage]
})
export class AjudaRedacaoPageModule {}
