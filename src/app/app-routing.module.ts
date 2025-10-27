import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', loadChildren: () => import('./modules/homepage/homepage.module').then(m => m.HomepageModule) },
  { path: 'assistence', loadChildren: () => import('./modules/assistence/assistence.module').then(m => m.AssistenceModule) },
  { path: 'chatAssistence/:idTicket', loadChildren: () => import('./modules/chat/chat.module').then(m => m.ChatModule) },
  { path: 'operatorChat/:idTicket', loadChildren: () => import('./modules/operator-chat/operator-chat.module').then(m => m.OperatorChatModule) }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
