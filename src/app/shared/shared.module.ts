import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { UpHeaderComponent } from './up-header.component';
import { ExpandableDivComponent } from '../expandable-div/expandable-div.component';

@NgModule({
  imports: [CommonModule, RouterModule, IonicModule],
  declarations: [UpHeaderComponent, ExpandableDivComponent],
  exports: [UpHeaderComponent, ExpandableDivComponent],
})
export class SharedModule {}
