import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AssistenceComponent } from './assistence.component';

const routes: Routes = [{ path: '', component: AssistenceComponent }];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AssistenceRoutingModule { }
