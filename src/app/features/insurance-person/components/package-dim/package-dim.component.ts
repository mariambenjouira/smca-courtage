import { Component } from '@angular/core';

@Component({
  selector: 'app-package-dim',
  templateUrl: './package-dim.component.html',
  styleUrls: ['./package-dim.component.css']
})
export class PackageDimComponent {
  packageDetails = {
    title: 'Package DIM',
    subtitle: 'Décès – Incapacité – Maladie',
    description: 'Une couverture complète pour vous protéger, vous et vos proches, face aux aléas de la vie.',
    guarantees: [
      {
        icon: 'fas fa-heartbeat',
        title: 'Prise en charge des frais médicaux',
        description: 'Remboursement des consultations, hospitalisations, médicaments et soins',
        details: [
          'Consultations médicales',
          'Hospitalisations et chirurgies',
          'Médicaments prescrits',
          'Analyses et examens',
          'Soins dentaires et optiques'
        ]
      },
      {
        icon: 'fas fa-hand-holding-usd',
        title: 'Capital Décès',
        description: 'Protection financière de vos proches en cas de décès',
        details: [
          'Versement d\'un capital aux bénéficiaires',
          'Couverture décès toutes causes',
          'Double capital en cas d\'accident',
          'Frais d\'obsèques',
          'Capital indexé'
        ]
      },
      {
        icon: 'fas fa-wheelchair',
        title: 'Rente Invalidité',
        description: 'Revenu de remplacement en cas d\'invalidité permanente',
        details: [
          'Rente mensuelle viagère',
          'Taux selon degré d\'invalidité',
          'Versement immédiat',
          'Indexation annuelle',
          'Aménagement du domicile'
        ]
      },
      {
        icon: 'fas fa-bed',
        title: 'Indemnités Journalières',
        description: 'Compensation en cas d\'incapacité temporaire de travail',
        details: [
          'Indemnités dès le 4ème jour',
          'Maintien du niveau de vie',
          'Maladie et accident',
          'Hospitalisation',
          'Convalescence'
        ]
      }
    ],
    contractTypes: [
      {
        type: 'Contrat Groupe',
        description: 'Pour les entreprises souhaitant couvrir leurs employés',
        benefits: [
          'Tarifs avantageux',
          'Gestion simplifiée',
          'Avantage social pour les salariés',
          'Fiscalité optimisée'
        ]
      },
      {
        type: 'Contrat Individuel',
        description: 'Pour les particuliers et professions libérales',
        benefits: [
          'Couverture personnalisée',
          'Garanties à la carte',
          'Choix du niveau de protection',
          'Portabilité du contrat'
        ]
      }
    ]
  };
}
