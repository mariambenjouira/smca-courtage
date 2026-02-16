import { Component } from '@angular/core';

interface MenuItem {
  label: string;
  icon: string;
  route: string;
  badge?: string;
}

@Component({
  selector: 'app-admin-sidebar',
  templateUrl: './admin-sidebar.component.html',
  styleUrls: ['./admin-sidebar.component.css']
})
export class AdminSidebarComponent {
  menuItems: MenuItem[] = [
    {
      label: 'Tableau de bord',
      icon: 'fas fa-chart-line',
      route: '/admin/dashboard'
    },
    {
      label: 'Contacts',
      icon: 'fas fa-envelope',
      route: '/admin/contacts',
      badge: '12'
    },
    {
      label: 'Demandes d\'audit',
      icon: 'fas fa-clipboard-check',
      route: '/admin/audits',
      badge: '5'
    },
    {
      label: 'Partenaires',
      icon: 'fas fa-handshake',
      route: '/admin/partners'
    },
    {
      label: 'Contenu',
      icon: 'fas fa-file-alt',
      route: '/admin/content'
    },
    {
      label: 'Paramètres',
      icon: 'fas fa-cog',
      route: '/admin/settings'
    }
  ];
}