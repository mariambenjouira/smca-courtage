import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-services-section',
  templateUrl: './services-section.component.html',
  styleUrls: ['./services-section.component.css']
})
export class ServicesSectionComponent {

  services = [
    {
      icon: 'fas fa-car',
      title: 'Assurance Dommages',
      description: 'Protection complète de vos biens : automobile, multirisques, transport',
      route: '/assurances-dommages'
    },
    {
      icon: 'fas fa-users',
      title: 'Assurance de Personnes',
      description: 'Couverture santé, prévoyance, retraite pour vous et vos équipes',
      route: '/assurances-personnes'
    },
    {
      icon: 'fas fa-credit-card',
      title: 'Assurance Crédit',
      description: 'Protection contre l\'insolvabilité et le non-paiement',
      route: '/assurances-dommages'
    },
    {
      icon: 'fas fa-shipping-fast',
      title: 'Assurance Transport',
      description: 'Couverture maritime, terrestre et aérienne',
      route: '/assurances-dommages'
    },
    {
      icon: 'fas fa-hard-hat',
      title: 'Tous Risques Chantier',
      description: 'Protection des ouvrages en construction et montage',
      route: '/assurances-dommages'
    }
  ];

  constructor(private router: Router) { }

  navigateToService(route: string) {
    this.router.navigate([route]);
  }

  viewAllServices() {
    this.router.navigate(['/assurances-dommages']);
  }
}
