import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PartnersManagementComponent } from './partners-management.component';

const routes: Routes = [
  {
    path: '',
    component: PartnersManagementComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PartnersManagementRoutingModule { }