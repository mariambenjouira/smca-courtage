import { Component } from '@angular/core';

@Component({
  selector: 'app-individual-accidents',
  templateUrl: './individual-accidents.component.html',
  styleUrls: ['./individual-accidents.component.css']
})
export class IndividualAccidentsComponent {
  coverageDetails = {
    title: 'Individuelle Accidents',
    subtitle: 'Protection complète contre les accidents de la vie',
    description: 'Une assurance qui vous protège 24h/24 et 7j/7, en tous lieux et pour toutes activités.',
    indemnities: [
      {
        icon: 'fas fa-skull-crossbones',
        title: 'Décès',
        description: 'Capital versé aux bénéficiaires',
        amount: 'Selon le capital souscrit',
        features: [
          'Décès accidentel',
          'Double capital si accident de transport',
          'Versement immédiat',
          'Frais d\'obsèques'
        ]
      },
      {
        icon: 'fas fa-user-injured',
        title: 'Infirmité Permanente',
        description: 'Indemnisation selon le taux d\'invalidité',
        amount: 'Barème médical',
        features: [
          'Évaluation par expert médical',
          'Indemnisation proportionnelle',
          'Réévaluation possible',
          'Aide à la réinsertion'
        ]
      },
      {
        icon: 'fas fa-bed',
        title: 'Incapacité Temporaire',
        description: 'Indemnités journalières',
        amount: 'Montant fixé au contrat',
        features: [
          'Versement dès le 1er jour',
          'Maintien du revenu',
          'Sans franchise',
          'Durée illimitée'
        ]
      },
      {
        icon: 'fas fa-hospital',
        title: 'Frais Médicaux',
        description: 'Prise en charge des soins',
        amount: 'Jusqu\'au plafond du contrat',
        features: [
          'Hospitalisation',
          'Soins ambulatoires',
          'Médicaments',
          'Appareillage et prothèses'
        ]
      }
    ],
    coverage: {
      title: 'Étendue de la couverture',
      items: [
        'Accidents de la vie courante',
        'Accidents domestiques',
        'Accidents de sport et loisirs',
        'Accidents de circulation',
        'Accidents professionnels',
        'Accidents scolaires',
        'Agression et attentat',
        'Catastrophes naturelles'
      ]
    },
    benefits: [
      '24h/24 - 7j/7',
      'Monde entier',
      'Toutes activités',
      'Sans franchise',
      'Indemnisation rapide',
      'Assistance incluse'
    ]
  };
}
