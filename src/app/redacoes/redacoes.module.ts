import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';
import { RedacoesPageRoutingModule } from './redacoes-routing.module';
import { RedacoesPage } from './redacoes.page';

@NgModule({
  imports: [CommonModule, IonicModule, SharedModule, RedacoesPageRoutingModule],
  declarations: [RedacoesPage],
})
export class RedacoesPageModule {}
