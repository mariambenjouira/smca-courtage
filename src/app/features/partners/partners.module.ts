import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

import { PartnersRoutingModule } from './partners-routing.module';
import { PartnersComponent } from './partners.component';

@NgModule({
  declarations: [
    PartnersComponent
  ],
  imports: [
    SharedModule,
    PartnersRoutingModule
  ]
})
export class PartnersModule { }
