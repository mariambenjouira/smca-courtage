import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

import { AboutRoutingModule } from './about-routing.module';
import { AboutComponent } from './about.component';
import { WhoWeAreComponent } from './components/who-we-are/who-we-are.component';
import { OurRoleComponent } from './components/our-role/our-role.component';
import { OurValuesComponent } from './components/our-values/our-values.component';

@NgModule({
  declarations: [
    AboutComponent,
    WhoWeAreComponent,
    OurRoleComponent,
    OurValuesComponent
  ],
  imports: [
    SharedModule,
    AboutRoutingModule
  ]
})
export class AboutModule { }
