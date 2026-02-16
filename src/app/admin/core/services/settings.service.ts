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

  updateSettings(settings: UserSettings): Observable<boolean> {
    // Simulation d'une requête API
    return of(true).pipe(
      delay(500),
      map(() => {
        localStorage.setItem(this.STORAGE_KEY, JSON.stringify(settings));
        this.settingsSubject.next(settings);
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
}