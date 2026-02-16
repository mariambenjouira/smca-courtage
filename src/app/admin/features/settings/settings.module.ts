import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

import { SettingsRoutingModule } from './settings-routing.module';
import { SettingsComponent } from './settings.component';
import { AdminSharedModule } from '../../shared/admin-shared/admin-shared.module';
import { ProfileSettingsComponent } from './components/profile-settings/profile-settings.component';
import { SecuritySettingsComponent } from './components/security-settings/security-settings.component';
import { AppearanceSettingsComponent } from './components/appearance-settings/appearance-settings.component';
import { NotificationSettingsComponent } from './components/notification-settings/notification-settings.component';

@NgModule({
  declarations: [
    SettingsComponent,
    ProfileSettingsComponent,
    SecuritySettingsComponent,
    AppearanceSettingsComponent,
    NotificationSettingsComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SettingsRoutingModule,
    AdminSharedModule
  ]
})
export class SettingsModule { }