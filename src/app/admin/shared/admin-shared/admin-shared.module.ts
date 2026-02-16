import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

import { AdminHeaderComponent } from '../components/admin-header/admin-header.component';
import { AdminSidebarComponent } from '../components/admin-sidebar/admin-sidebar.component';
import { AdminCardComponent } from '../components/admin-card/admin-card.component';
import { ExportDropdownComponent } from '../components/export-dropdown/export-dropdown.component';

@NgModule({
  declarations: [
    AdminHeaderComponent,
    AdminSidebarComponent,
    ExportDropdownComponent,
    AdminCardComponent
  ],
  imports: [
    CommonModule,
    RouterModule
  ],
  exports: [
    CommonModule,
    RouterModule,
    AdminHeaderComponent,
    AdminSidebarComponent,
    ExportDropdownComponent,
    AdminCardComponent
  ]
})
export class AdminSharedModule { }