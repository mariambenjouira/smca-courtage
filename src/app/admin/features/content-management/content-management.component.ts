import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-content-management',
  templateUrl: './content-management.component.html',
  styleUrls: ['./content-management.component.css']
})
export class ContentManagementComponent implements OnInit {
  activeTab: 'home' | 'about' | 'services' | 'seo' = 'home';

  tabs = [
    {
      id: 'home' as const,
      label: 'Page d\'accueil',
      icon: 'fas fa-home'
    },
    {
      id: 'about' as const,
      label: 'À propos',
      icon: 'fas fa-info-circle'
    },
    {
      id: 'services' as const,
      label: 'Services',
      icon: 'fas fa-briefcase'
    },
    {
      id: 'seo' as const,
      label: 'SEO & Meta',
      icon: 'fas fa-search'
    }
  ];

  constructor() { }

  ngOnInit(): void { }

  setActiveTab(tab: 'home' | 'about' | 'services' | 'seo'): void {
    this.activeTab = tab;
  }
}