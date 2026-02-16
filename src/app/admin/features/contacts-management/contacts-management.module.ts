import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { ContactsManagementRoutingModule } from './contacts-management-routing.module';
import { ContactsManagementComponent } from './contacts-management.component';
import { AdminSharedModule } from '../../shared/admin-shared/admin-shared.module';
import { ContactDetailsModalComponent } from './components/contact-details-modal/contact-details-modal.component';

@NgModule({
  declarations: [
    ContactsManagementComponent,
    ContactDetailsModalComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    ContactsManagementRoutingModule,
    AdminSharedModule
  ]
})
export class ContactsManagementModule { }