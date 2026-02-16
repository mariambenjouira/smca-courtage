import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';

import { AuditsManagementRoutingModule } from './audits-management-routing.module';
import { AuditsManagementComponent } from './audits-management.component';
import { AdminSharedModule } from '../../shared/admin-shared/admin-shared.module';
import { AuditDetailsModalComponent } from './components/audit-details-modal/audit-details-modal.component';

@NgModule({
  declarations: [
    AuditsManagementComponent,
    AuditDetailsModalComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    AuditsManagementRoutingModule,
    AdminSharedModule
  ]
})
export class AuditsManagementModule { }