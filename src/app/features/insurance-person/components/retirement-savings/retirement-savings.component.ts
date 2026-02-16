import { Component } from '@angular/core';

@Component({
  selector: 'app-retirement-savings',
  templateUrl: './retirement-savings.component.html',
  styleUrls: ['./retirement-savings.component.css']
})
export class RetirementSavingsComponent {
  savingsDetails = {
    title: 'Épargne Retraite',
    subtitle: 'Préparez sereinement votre avenir',
    description: 'Un contrat d\'épargne flexible qui vous permet de vous constituer un complément de revenus pour votre retraite.',
    features: [
      {
        icon: 'fas fa-coins',
        title: 'Libre choix du montant',
        description: 'Vous décidez du montant de vos versements selon vos capacités',
        details: [
          'Montant minimum accessible',
          'Versements libres',
          'Possibilité de suspension',
          'Reprise à tout moment'
        ]
      },
      {
        icon: 'fas fa-calendar-check',
        title: 'Choix de la périodicité',
        description: 'Adaptez le rythme de vos cotisations',
        details: [
          'Versements mensuels',
          'Versements trimestriels',
          'Versements annuels',
          'Versements ponctuels'
        ]
      },
      {
        icon: 'fas fa-shield-alt',
        title: 'Sécurité et rentabilité',
        description: 'Un placement sûr avec un rendement attractif',
        details: [
          'Garantie du capital',
          'Taux de rendement compétitif',
          'Participation aux bénéfices',
          'Fiscalité avantageuse'
        ]
      },
      {
        icon: 'fas fa-hand-holding-usd',
        title: 'Mode de jouissance personnalisable',
        description: 'Choisissez comment profiter de votre épargne',
        details: [
          'Rente viagère',
          'Rente avec réversion',
          'Capital unique',
          'Rente temporaire'
        ]
      }
    ],
    advantages: [
      {
        title: 'Souplesse',
        description: 'Adaptez vos versements à votre situation',
        icon: 'fas fa-hand-holding-heart'
      },
      {
        title: 'Sécurité',
        description: 'Votre capital est garanti',
        icon: 'fas fa-lock'
      },
      {
        title: 'Performance',
        description: 'Rendement attractif sur le long terme',
        icon: 'fas fa-chart-line'
      },
      {
        title: 'Fiscalité',
        description: 'Avantages fiscaux selon la législation',
        icon: 'fas fa-percentage'
      },
      {
        title: 'Transmission',
        description: 'Protégez vos proches',
        icon: 'fas fa-users'
      },
      {
        title: 'Disponibilité',
        description: 'Possibilité de rachats partiels',
        icon: 'fas fa-hand-holding-usd'
      }
    ],
    whyStart: [
      'Plus vous commencez tôt, plus vous épargnez sereinement',
      'Constitution d\'un capital progressif',
      'Effet des intérêts composés',
      'Maintien de votre niveau de vie à la retraite',
      'Indépendance financière'
    ]
  };
}
