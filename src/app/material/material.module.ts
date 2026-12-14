import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';
import { MaterialPageRoutingModule } from './material-routing.module';
import { MaterialPage } from './material.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    MaterialPageRoutingModule
  ],
  declarations: [MaterialPage],
})
export class MaterialPageModule {}
