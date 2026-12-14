import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { MissoesPageRoutingModule } from './missoes-routing.module';

import { MissoesPage } from './missoes.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    MissoesPageRoutingModule
  ],
  declarations: [MissoesPage]
})
export class MissoesPageModule {}
