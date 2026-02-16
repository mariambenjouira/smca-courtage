import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

import { InsurancePersonRoutingModule } from './insurance-person-routing.module';
import { InsurancePersonComponent } from './insurance-person.component';
import { PackageDimComponent } from './components/package-dim/package-dim.component';
import { IndividualAccidentsComponent } from './components/individual-accidents/individual-accidents.component';
import { TravelInsuranceComponent } from './components/travel-insurance/travel-insurance.component';
import { RetirementSavingsComponent } from './components/retirement-savings/retirement-savings.component';

@NgModule({
  declarations: [
    InsurancePersonComponent,
    PackageDimComponent,
    IndividualAccidentsComponent,
    TravelInsuranceComponent,
    RetirementSavingsComponent
  ],
  imports: [
    SharedModule,
    InsurancePersonRoutingModule
  ]
})
export class InsurancePersonModule { }
