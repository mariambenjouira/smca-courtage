import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { InsuranceDamageComponent } from './insurance-damage.component';

const routes: Routes = [
  {
    path: '',
    component: InsuranceDamageComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class InsuranceDamageRoutingModule { }
