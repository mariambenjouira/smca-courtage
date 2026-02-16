import { Component, OnInit } from '@angular/core';

export interface SettingsTab {
  id: string;
  label: string;
  icon: string;
}

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css']
})
export class SettingsComponent implements OnInit {
  tabs: SettingsTab[] = [
    { id: 'profile', label: 'Profil', icon: 'fas fa-user' },
    { id: 'security', label: 'Sécurité', icon: 'fas fa-shield-alt' },
    { id: 'appearance', label: 'Apparence', icon: 'fas fa-palette' },
    { id: 'notifications', label: 'Notifications', icon: 'fas fa-bell' }
  ];
  
  activeTab: string = 'profile';

  constructor() { }

  ngOnInit(): void {
  }

  setActiveTab(tabId: string): void {
    this.activeTab = tabId;
  }
}