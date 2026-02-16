import { Component } from '@angular/core';

@Component({
  selector: 'app-travel-insurance',
  templateUrl: './travel-insurance.component.html',
  styleUrls: ['./travel-insurance.component.css']
})
export class TravelInsuranceComponent {
  insuranceDetails = {
    title: 'Assistance / Assurance Voyage',
    subtitle: 'Voyagez l\'esprit tranquille',
    description: 'Une protection complète pour tous vos déplacements à l\'étranger, en famille ou en groupe.',
    assistanceTypes: [
      {
        icon: 'fas fa-medkit',
        title: 'Assistance Médicale',
        services: [
          'Information et orientation médicale 24h/24',
          'Organisation et prise en charge du transport sanitaire',
          'Rapatriement médical',
          'Avance des frais médicaux',
          'Envoi de médicaments introuvables',
          'Visite d\'un proche en cas d\'hospitalisation',
          'Rapatriement du corps en cas de décès'
        ]
      },
      {
        icon: 'fas fa-briefcase-medical',
        title: 'Assistance Décès',
        services: [
          'Organisation et prise en charge du rapatriement',
          'Transport des membres de la famille',
          'Formalités administratives',
          'Avance de fonds pour les frais funéraires',
          'Assistance psychologique'
        ]
      },
      {
        icon: 'fas fa-balance-scale',
        title: 'Assistance Juridique',
        services: [
          'Information juridique',
          'Avance de caution pénale',
          'Honoraires d\'avocat',
          'Frais de traduction',
          'Transmission de messages urgents'
        ]
      },
      {
        icon: 'fas fa-tools',
        title: 'Assistance Technique',
        services: [
          'Dépannage et remorquage du véhicule',
          'Rapatriement du véhicule',
          'Véhicule de remplacement',
          'Frais d\'hôtel en cas d\'immobilisation',
          'Retour des passagers',
          'Assistance bagages'
        ]
      }
    ],
    contractTypes: [
      {
        type: 'Contrat Individuel',
        description: 'Pour vos voyages personnels',
        duration: 'À l\'année ou au voyage',
        icon: 'fas fa-user'
      },
      {
        type: 'Contrat Groupe',
        description: 'Pour les entreprises et organisations',
        duration: 'Couverture collective',
        icon: 'fas fa-users'
      }
    ],
    destinations: [
      'Europe',
      'Monde entier (hors USA/Canada)',
      'Monde entier (USA/Canada inclus)',
      'Tunisie et Maghreb'
    ],
    additionalBenefits: [
      'Pas de franchise',
      'Pas de délai de carence',
      'Extension aux sports à risque (option)',
      'Couverture annulation voyage',
      'Assurance bagages',
      'Responsabilité civile à l\'étranger'
    ]
  };
}
