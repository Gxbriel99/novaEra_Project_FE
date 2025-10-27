import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { AssistenceRoutingModule } from './assistence-routing.module';
import { AssistenceComponent } from './assistence.component';
import { ShareComponentsModule } from 'src/app/share-components/share-components.module';
import { FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';


@NgModule({
  declarations: [
    AssistenceComponent
  ],
  imports: [
    CommonModule,
    AssistenceRoutingModule,
    ShareComponentsModule,
    FormsModule
  ]
})
export class AssistenceModule { }
