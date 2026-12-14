import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { SharedModule } from '../shared/shared.module';
import { ChatBotPageRoutingModule } from './chat-bot-routing.module';
import { ChatBotPage } from './chat-bot.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    SharedModule,
    ChatBotPageRoutingModule
  ],
  declarations: [ChatBotPage],
})
export class ChatBotPageModule {}
