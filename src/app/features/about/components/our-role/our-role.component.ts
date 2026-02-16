import { Component } from '@angular/core';

@Component({
  selector: 'app-our-role',
  templateUrl: './our-role.component.html',
  styleUrls: ['./our-role.component.css']
})
export class OurRoleComponent {
  roles = [
    {
      icon: 'fas fa-clipboard-check',
      title: 'Audit des assurances existantes',
      description: 'Analyse complète de vos contrats actuels'
    },
    {
      icon: 'fas fa-eye',
      title: 'Visite du risque',
      description: 'Évaluation sur site de vos besoins'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Plan de prévention',
      description: 'Élaboration de stratégies de protection'
    },
    {
      icon: 'fas fa-file-contract',
      title: 'Programme d\'assurance',
      description: 'Conception sur mesure de votre couverture'
    },
    {
      icon: 'fas fa-balance-scale',
      title: 'Négociation et placement',
      description: 'Obtention des meilleures conditions'
    },
    {
      icon: 'fas fa-hands-helping',
      title: 'Suivi des sinistres',
      description: 'Accompagnement jusqu\'au règlement définitif'
    }
  ];
}
