import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';

import { ResetSenhaPageRoutingModule } from './reset-senha-routing.module';

import { ResetSenhaPage } from './reset-senha.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ResetSenhaPageRoutingModule
  ],
  declarations: [ResetSenhaPage]
})
export class ResetSenhaPageModule {}
