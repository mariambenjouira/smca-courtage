import { Component } from '@angular/core';

@Component({
  selector: 'app-audit-process',
  templateUrl: './audit-process.component.html',
  styleUrls: ['./audit-process.component.css']
})
export class AuditProcessComponent {
  processSteps = [
    {
      number: '01',
      icon: 'fas fa-clipboard-check',
      title: 'Audit des assurances en cours',
      description: 'Analyse détaillée de vos contrats actuels',
      details: [
        'Inventaire de vos garanties',
        'Vérification des couvertures',
        'Identification des doublons',
        'Détection des lacunes'
      ]
    },
    {
      number: '02',
      icon: 'fas fa-search',
      title: 'Analyse des risques',
      description: 'Évaluation complète de votre exposition',
      details: [
        'Identification des risques',
        'Évaluation de leur impact',
        'Hiérarchisation des priorités',
        'Cartographie des vulnérabilités'
      ]
    },
    {
      number: '03',
      icon: 'fas fa-shield-alt',
      title: 'Plan de prévention',
      description: 'Recommandations pour réduire les risques',
      details: [
        'Mesures de prévention',
        'Actions correctives',
        'Amélioration de la sécurité',
        'Formation du personnel'
      ]
    },
    {
      number: '04',
      icon: 'fas fa-file-contract',
      title: 'Élaboration du cahier des charges',
      description: 'Définition précise de vos besoins',
      details: [
        'Spécifications détaillées',
        'Garanties nécessaires',
        'Niveaux de couverture',
        'Options souhaitées'
      ]
    },
    {
      number: '05',
      icon: 'fas fa-balance-scale',
      title: 'Négociation auprès des compagnies',
      description: 'Obtention des meilleures conditions',
      details: [
        'Appel d\'offres',
        'Comparaison des propositions',
        'Négociation des tarifs',
        'Optimisation des garanties'
      ]
    },
    {
      number: '06',
      icon: 'fas fa-hands-helping',
      title: 'Suivi et gestion des sinistres',
      description: 'Accompagnement jusqu\'au règlement',
      details: [
        'Déclaration des sinistres',
        'Constitution des dossiers',
        'Suivi avec les assureurs',
        'Défense de vos intérêts'
      ]
    }
  ];

  benefits = [
    {
      icon: 'fas fa-money-bill-wave',
      title: 'Économies garanties',
      description: 'Optimisation de vos coûts d\'assurance'
    },
    {
      icon: 'fas fa-umbrella',
      title: 'Meilleure protection',
      description: 'Couverture adaptée à vos vrais besoins'
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Vision claire',
      description: 'Compréhension complète de vos garanties'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Tranquillité d\'esprit',
      description: 'Un expert à vos côtés'
    }
  ];
}
