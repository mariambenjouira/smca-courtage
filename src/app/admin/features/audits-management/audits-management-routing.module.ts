import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuditsManagementComponent } from './audits-management.component';

const routes: Routes = [
  {
    path: '',
    component: AuditsManagementComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AuditsManagementRoutingModule { }