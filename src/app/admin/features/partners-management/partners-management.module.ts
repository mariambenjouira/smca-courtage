import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { PartnersManagementRoutingModule } from './partners-management-routing.module';
import { PartnersManagementComponent } from './partners-management.component';
import { AdminSharedModule } from '../../shared/admin-shared/admin-shared.module';
import { PartnerFormModalComponent } from './components/partner-form-modal/partner-form-modal.component';
import { PartnerCardComponent } from './components/partner-card/partner-card.component';

@NgModule({
  declarations: [
    PartnersManagementComponent,
    PartnerFormModalComponent,
    PartnerCardComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    PartnersManagementRoutingModule,
    AdminSharedModule
  ]
})
export class PartnersManagementModule { }