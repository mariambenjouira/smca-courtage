import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InsurancePersonComponent } from './insurance-person.component';

const routes: Routes = [
  {
    path: '',
    component: InsurancePersonComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InsurancePersonRoutingModule { }
