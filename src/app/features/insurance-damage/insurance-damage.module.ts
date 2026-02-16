import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

import { InsuranceDamageRoutingModule } from './insurance-damage-routing.module';
import { InsuranceDamageComponent } from './insurance-damage.component';
import { AutomobileComponent } from './components/automobile/automobile.component';
import { MultirisquesComponent } from './components/multirisques/multirisques.component';
import { ConstructionComponent } from './components/construction/construction.component';
import { TransportComponent } from './components/transport/transport.component';
import { CreditComponent } from './components/credit/credit.component';

@NgModule({
  declarations: [
    InsuranceDamageComponent,
    AutomobileComponent,
    MultirisquesComponent,
    ConstructionComponent,
    TransportComponent,
    CreditComponent
  ],
  imports: [
    SharedModule,
    InsuranceDamageRoutingModule
  ]
})
export class InsuranceDamageModule { }
