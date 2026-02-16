import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { SettingsService, UserSettings } from '../../settings.service';

@Component({
  selector: 'app-appearance-settings',
  templateUrl: './appearance-settings.component.html',
  styleUrls: ['./appearance-settings.component.css']
})
export class AppearanceSettingsComponent implements OnInit {
  appearanceForm!: FormGroup;
  currentSettings: UserSettings | null = null;
  isSubmitting = false;
  successMessage = '';

  themes = [
    { value: 'light', label: 'Clair', icon: 'fas fa-sun' },
    { value: 'dark', label: 'Sombre', icon: 'fas fa-moon' },
    { value: 'auto', label: 'Automatique', icon: 'fas fa-adjust' }
  ];

  languages = [
    { value: 'fr', label: 'Français', flag: '🇫🇷' },
    { value: 'en', label: 'English', flag: '🇬🇧' },
    { value: 'ar', label: 'العربية', flag: '🇹🇳' }
  ];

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
      if (this.appearanceForm) {
        this.appearanceForm.patchValue({
          theme: settings.appearance.theme,
          language: settings.appearance.language,
          compactMode: settings.appearance.compactMode
        });
      }
    });
  }

  initForm(): void {
    this.appearanceForm = this.fb.group({
      theme: [this.currentSettings?.appearance.theme || 'light'],
      language: [this.currentSettings?.appearance.language || 'fr'],
      compactMode: [this.currentSettings?.appearance.compactMode || false]
    });
  }

  async onSubmit(): Promise<void> {
    this.isSubmitting = true;
    this.successMessage = '';

    const formValue = this.appearanceForm.value;
    const updatedSettings: UserSettings = {
      ...this.currentSettings!,
      appearance: {
        theme: formValue.theme,
        language: formValue.language,
        compactMode: formValue.compactMode
      }
    };

    this.settingsService.updateSettings(updatedSettings).subscribe({
      next: () => {
        this.successMessage = 'Paramètres d\'apparence mis à jour !';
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
}