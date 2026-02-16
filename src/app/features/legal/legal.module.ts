import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

import { LegalRoutingModule } from './legal-routing.module';
import { LegalComponent } from './legal.component';

@NgModule({
  declarations: [
    LegalComponent
  ],
  imports: [
    SharedModule,
    LegalRoutingModule
  ]
})
export class LegalModule { }
