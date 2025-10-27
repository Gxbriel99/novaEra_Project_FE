import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { OperatorChatRoutingModule } from './operator-chat-routing.module';
import { OperatorChatComponent } from './operator-chat.component';
import { FormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    OperatorChatComponent
  ],
  imports: [
    CommonModule,
    OperatorChatRoutingModule,
    FormsModule
  ]
})
export class OperatorChatModule { }
