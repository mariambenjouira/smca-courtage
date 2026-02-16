import { NgModule } from '@angular/core';
import { SharedModule } from 'src/app/shared/shared.module';

import { HomeRoutingModule } from './home-routing.module';
import { HomeComponent } from './home.component';
import { HeroSectionComponent } from './components/hero-section/hero-section.component';
import { MissionSectionComponent } from './components/mission-section/mission-section.component';
import { ServicesSectionComponent } from './components/services-section/services-section.component';
import { WhyChooseSectionComponent } from './components/why-choose-section/why-choose-section.component';

@NgModule({
  declarations: [
    HomeComponent,
    HeroSectionComponent,
    MissionSectionComponent,
    ServicesSectionComponent,
    WhyChooseSectionComponent
  ],
  imports: [
    SharedModule,
    HomeRoutingModule
  ]
})
export class HomeModule { }
