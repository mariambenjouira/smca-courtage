import { Component } from '@angular/core';

@Component({
  selector: 'app-construction',
  templateUrl: './construction.component.html',
  styleUrls: ['./construction.component.css']
})
export class ConstructionComponent {
  coverageDetails = {
    title: 'Tous Risques Chantier / Montage',
    subtitle: 'Protection complète de vos projets de construction',
    description: 'Une assurance globale qui couvre l\'ensemble des risques liés aux travaux de construction, d\'installation et de montage.',
    mainCoverages: [
      {
        title: 'Dommages matériels',
        items: [
          'Ouvrages en cours de construction',
          'Matériaux et équipements sur site',
          'Installations provisoires',
          'Existants et avoisinants'
        ]
      },
      {
        title: 'Responsabilité Civile',
        items: [
          'Dommages corporels aux tiers',
          'Dommages matériels causés aux tiers',
          'Dommages immatériels consécutifs',
          'Responsabilité après réception'
        ]
      }
    ],
    risks: [
      'Incendie, explosion, foudre',
      'Dégâts des eaux, inondations',
      'Tempête, grêle, neige',
      'Vol et vandalisme',
      'Effondrement, éboulement',
      'Erreurs de conception ou de montage',
      'Faute de l\'entrepreneur',
      'Catastrophes naturelles'
    ],
    benefits: [
      {
        icon: 'fas fa-umbrella',
        title: 'Couverture complète',
        description: 'De la préparation du terrain à la réception définitive'
      },
      {
        icon: 'fas fa-users',
        title: 'Tous les intervenants',
        description: 'Maître d\'ouvrage, entrepreneurs, sous-traitants'
      },
      {
        icon: 'fas fa-globe',
        title: 'Protection étendue',
        description: 'Travaux neufs, extensions, rénovations'
      },
      {
        icon: 'fas fa-clock',
        title: 'Période de garantie',
        description: 'Maintien après achèvement des travaux'
      }
    ]
  };
}
