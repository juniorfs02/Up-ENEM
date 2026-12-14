import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { AjudaRedacaoPageRoutingModule } from './ajuda-redacao-routing.module';

import { AjudaRedacaoPage } from './ajuda-redacao.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    AjudaRedacaoPageRoutingModule
  ],
  declarations: [AjudaRedacaoPage]
})
export class AjudaRedacaoPageModule {}
