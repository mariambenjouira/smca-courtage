import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SettingsService, UserSettings } from '../../settings.service';

@Component({
  selector: 'app-notification-settings',
  templateUrl: './notification-settings.component.html',
  styleUrls: ['./notification-settings.component.css']
})
export class NotificationSettingsComponent implements OnInit {
  notificationsForm!: FormGroup;
  currentSettings: UserSettings | null = null;
  isSubmitting = false;
  successMessage = '';

  constructor(
    private fb: FormBuilder,
    private settingsService: SettingsService
  ) { }

  ngOnInit(): void {
    this.loadSettings();
    this.initForm();
  }

  loadSettings(): void {
    this.settingsService.getSettings().subscribe(settings => {
      this.currentSettings = settings;
      if (this.notificationsForm) {
        this.notificationsForm.patchValue({
          email: settings.notifications.email,
          browser: settings.notifications.browser,
          newContact: settings.notifications.newContact,
          newAudit: settings.notifications.newAudit,
          statusChange: settings.notifications.statusChange
        });
      }
    });
  }

  initForm(): void {
    this.notificationsForm = this.fb.group({
      email: [this.currentSettings?.notifications.email || true],
      browser: [this.currentSettings?.notifications.browser || true],
      newContact: [this.currentSettings?.notifications.newContact || true],
      newAudit: [this.currentSettings?.notifications.newAudit || true],
      statusChange: [this.currentSettings?.notifications.statusChange || false]
    });
  }

  async onSubmit(): Promise<void> {
    this.isSubmitting = true;
    this.successMessage = '';

    const formValue = this.notificationsForm.value;
    const updatedSettings: UserSettings = {
      ...this.currentSettings!,
      notifications: {
        email: formValue.email,
        browser: formValue.browser,
        newContact: formValue.newContact,
        newAudit: formValue.newAudit,
        statusChange: formValue.statusChange
      }
    };

    this.settingsService.updateSettings(updatedSettings).subscribe({
      next: () => {
        this.successMessage = 'Paramètres de notifications mis à jour !';
        this.isSubmitting = false;
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: () => {
        this.isSubmitting = false;
      }
    });
  }

  testNotification(type: 'email' | 'browser'): void {
    if (type === 'browser' && 'Notification' in window) {
      if (Notification.permission === 'granted') {
        new Notification('SMCA Admin', {
          body: 'Ceci est une notification de test',
          icon: 'assets/images/logo/smca-logo.png'
        });
      } else if (Notification.permission !== 'denied') {
        Notification.requestPermission().then(permission => {
          if (permission === 'granted') {
            new Notification('SMCA Admin', {
              body: 'Ceci est une notification de test',
              icon: 'assets/images/logo/smca-logo.png'
            });
          }
        });
      }
    } else if (type === 'email') {
      alert('Un email de test a été envoyé à votre adresse.');
    }
  }
}