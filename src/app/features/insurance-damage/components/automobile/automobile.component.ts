import { Component } from '@angular/core';

@Component({
  selector: 'app-automobile',
  templateUrl: './automobile.component.html',
  styleUrls: ['./automobile.component.css']
})
export class AutomobileComponent {
  coverages = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Responsabilité Civile',
      description: 'Couverture obligatoire des dommages causés aux tiers'
    },
    {
      icon: 'fas fa-car-crash',
      title: 'Tous Risques',
      description: 'Protection complète incluant dommages propres et vol'
    },
    {
      icon: 'fas fa-cars',
      title: 'Flotte Entreprise',
      description: 'Gestion optimisée de votre parc automobile professionnel'
    }
  ];

  features = [
    'Couverture adaptée à votre usage (professionnel ou privé)',
    'Assistance 24h/24 et 7j/7',
    'Véhicule de remplacement',
    'Protection du conducteur',
    'Garanties complémentaires personnalisables'
  ];
}
