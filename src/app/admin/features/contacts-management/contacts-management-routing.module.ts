import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ContactsManagementComponent } from './contacts-management.component';

const routes: Routes = [
  {
    path: '',
    component: ContactsManagementComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ContactsManagementRoutingModule { }