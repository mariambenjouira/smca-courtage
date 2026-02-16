import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

import { ContentManagementRoutingModule } from './content-management-routing.module';
import { ContentManagementComponent } from './content-management.component';
import { AdminSharedModule } from '../../shared/admin-shared/admin-shared.module';
import { HomeContentComponent } from './components/home-content/home-content.component';
import { AboutContentComponent } from './components/about-content/about-content.component';
import { ServicesContentComponent } from './components/services-content/services-content.component';
import { SeoSettingsComponent } from './components/seo-settings/seo-settings.component';

@NgModule({
  declarations: [
    ContentManagementComponent,
    HomeContentComponent,
    AboutContentComponent,
    ServicesContentComponent,
    SeoSettingsComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    ContentManagementRoutingModule,
    AdminSharedModule
  ]
})
export class ContentManagementModule { }