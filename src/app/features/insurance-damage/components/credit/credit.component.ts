import { Component } from '@angular/core';

@Component({
  selector: 'app-credit',
  templateUrl: './credit.component.html',
  styleUrls: ['./credit.component.css']
})
export class CreditComponent {
  benefits = [
    {
      icon: 'fas fa-shield-alt',
      title: 'Protection Financière',
      description: 'Sécurisez votre trésorerie contre le risque d\'impayés'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Développement Serein',
      description: 'Développez votre activité en toute confiance'
    },
    {
      icon: 'fas fa-globe',
      title: 'Export Sécurisé',
      description: 'Exportez sans crainte avec une couverture adaptée'
    },
    {
      icon: 'fas fa-balance-scale',
      title: 'Gestion Optimisée',
      description: 'Outils de surveillance et d\'analyse de vos créances'
    }
  ];

  coverages = [
    'Insolvabilité avérée du débiteur',
    'Non-paiement à l\'échéance',
    'Faillite et liquidation judiciaire',
    'Risque politique (pour l\'export)',
    'Catastrophes et force majeure',
    'Moratoire légal'
  ];

  features = [
    'Indemnisation jusqu\'à 90% du préjudice',
    'Analyse de la solvabilité de vos clients',
    'Suivi et relance des créances',
    'Assistance juridique',
    'Prévention des risques'
  ];
}
