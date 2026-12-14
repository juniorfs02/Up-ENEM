import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { DatasInfoPageRoutingModule } from './datas-info-routing.module';
import { DatasInfoPage } from './datas-info.page';
import { MaterialPageModule } from './../material/material.module';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    DatasInfoPageRoutingModule,
    MaterialPageModule
  ],
  declarations: [DatasInfoPage]
})
export class DatasInfoPageModule {}
