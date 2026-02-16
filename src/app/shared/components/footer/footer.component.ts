import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  currentYear = new Date().getFullYear();

  quickLinks = [
    { label: 'Accueil', route: '/' },
    { label: 'À Propos', route: '/a-propos' },
    { label: 'Assurances Dommages', route: '/assurances-dommages' },
    { label: 'Assurances de Personnes', route: '/assurances-personnes' }
  ];

  services = [
    { label: 'Audit & Conseil', route: '/audit-conseil' },
    { label: 'Partenaires', route: '/partenaires' },
    { label: 'Contact', route: '/contact' },
    { label: 'Mentions Légales', route: '/mentions-legales' }
  ];
}
