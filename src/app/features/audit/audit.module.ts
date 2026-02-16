import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

import { AuditRoutingModule } from './audit-routing.module';
import { AuditComponent } from './audit.component';
import { AuditProcessComponent } from './components/audit-process/audit-process.component';
import { AuditFormComponent } from './components/audit-form/audit-form.component';

@NgModule({
  declarations: [
    AuditComponent,
    AuditProcessComponent,
    AuditFormComponent
  ],
  imports: [
    SharedModule,
    AuditRoutingModule
  ]
})
export class AuditModule { }
