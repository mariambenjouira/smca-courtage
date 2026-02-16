import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { delay, map } from 'rxjs/operators';

export interface UserSettings {
  notifications: {
    email: boolean;
    browser: boolean;
    newContact: boolean;
    newAudit: boolean;
    statusChange: boolean;
  };
  appearance: {
    theme: 'light' | 'dark' | 'auto';
    language: 'fr' | 'en' | 'ar';
    compactMode: boolean;
  };
  preferences: {
    itemsPerPage: number;
    defaultView: 'list' | 'grid';
    autoRefresh: boolean;
    refreshInterval: number;
  };
}

@Injectable({
  providedIn: 'root'
})
export class SettingsService {
  private readonly STORAGE_KEY = 'user_settings';
  
  private defaultSettings: UserSettings = {
    notifications: {
      email: true,
      browser: true,
      newContact: true,
      newAudit: true,
      statusChange: false
    },
    appearance: {
      theme: 'light',
      language: 'fr',
      compactMode: false
    },
    preferences: {
      itemsPerPage: 10,
      defaultView: 'list',
      autoRefresh: false,
      refreshInterval: 30
    }
  };

  private settingsSubject = new BehaviorSubject<UserSettings>(this.defaultSettings);
  public settings$ = this.settingsSubject.asObservable();

  constructor() {
    this.loadSettings();
    this.applyTheme();
    this.applyLanguage();
  }

  private loadSettings(): void {
    const stored = localStorage.getItem(this.STORAGE_KEY);
    if (stored) {
      try {
        const settings = JSON.parse(stored);
        this.settingsSubject.next(settings);
      } catch (error) {
        console.error('Error loading settings:', error);
      }
    }
  }

  getSettings(): Observable<UserSettings> {
    return this.settings$;
  }

  getCurrentSettings(): UserSettings {
    return this.settingsSubject.value;
  }

  updateSettings(settings: UserSettings): Observable<boolean> {
    return of(true).pipe(
      delay(500),
      map(() => {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(settings));
        this.settingsSubject.next(settings);
        
        // Appliquer les changements visuels
        this.applyTheme(settings.appearance.theme);
        this.applyLanguage(settings.appearance.language);
        this.applyCompactMode(settings.appearance.compactMode);
        
        return true;
      })
    );
  }

  updatePartialSettings(partial: Partial<UserSettings>): Observable<boolean> {
    const current = this.settingsSubject.value;
    const updated = { ...current, ...partial };
    return this.updateSettings(updated);
  }

  resetSettings(): Observable<boolean> {
    return this.updateSettings(this.defaultSettings);
  }

  // Appliquer le thème
  private applyTheme(theme?: 'light' | 'dark' | 'auto'): void {
    const currentTheme = theme || this.settingsSubject.value.appearance.theme;
    const body = document.body;

    // Retirer les anciennes classes
    body.classList.remove('theme-light', 'theme-dark', 'theme-auto');

    if (currentTheme === 'auto') {
      // Détecter le thème système
      const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      body.classList.add(prefersDark ? 'theme-dark' : 'theme-light');
      body.classList.add('theme-auto');
    } else {
      body.classList.add(`theme-${currentTheme}`);
    }
  }

  // Appliquer la langue
  private applyLanguage(lang?: 'fr' | 'en' | 'ar'): void {
    const currentLang = lang || this.settingsSubject.value.appearance.language;
    const html = document.documentElement;

    html.setAttribute('lang', currentLang);
    html.setAttribute('dir', currentLang === 'ar' ? 'rtl' : 'ltr');

    // Ici vous pouvez intégrer un service de traduction comme ngx-translate
    console.log(`Language changed to: ${currentLang}`);
  }

  // Appliquer le mode compact
  private applyCompactMode(compact?: boolean): void {
    const isCompact = compact !== undefined ? compact : this.settingsSubject.value.appearance.compactMode;
    const body = document.body;

    if (isCompact) {
      body.classList.add('compact-mode');
    } else {
      body.classList.remove('compact-mode');
    }
  }

  // Écouter les changements du thème système
  watchSystemTheme(): void {
    if (this.settingsSubject.value.appearance.theme === 'auto') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      mediaQuery.addEventListener('change', (e) => {
        if (this.settingsSubject.value.appearance.theme === 'auto') {
          this.applyTheme('auto');
        }
      });
    }
  }
}
