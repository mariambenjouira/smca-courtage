import { Component } from '@angular/core';

@Component({
  selector: 'app-multirisques',
  templateUrl: './multirisques.component.html',
  styleUrls: ['./multirisques.component.css']
})
export class MultirisquesComponent {
  risks = [
    {
      icon: 'fas fa-fire',
      title: 'Incendie / Explosion',
      description: 'Couverture des dommages causés par le feu, la foudre et les explosions',
      details: [
        'Dommages aux bâtiments',
        'Destruction de marchandises',
        'Matériel et équipements',
        'Frais de déblaiement'
      ]
    },
    {
      icon: 'fas fa-cog',
      title: 'Bris de Machines',
      description: 'Protection contre les destructions soudaines d\'équipements',
      details: [
        'Machines de production',
        'Équipements informatiques',
        'Installations techniques',
        'Matériel médical'
      ]
    },
    {
      icon: 'fas fa-tint',
      title: 'Dégâts des Eaux',
      description: 'Couverture des dommages causés par l\'eau',
      details: [
        'Fuites et ruptures de canalisations',
        'Inondations',
        'Débordements',
        'Responsabilité envers les tiers'
      ]
    },
    {
      icon: 'fas fa-user-secret',
      title: 'Vol',
      description: 'Protection contre les vols par effraction',
      details: [
        'Effraction et escalade',
        'Vol avec violence',
        'Vandalisme',
        'Détérioration des locaux'
      ]
    },
    {
      icon: 'fas fa-window-maximize',
      title: 'Bris de Glaces & Enseignes',
      description: 'Garantie des vitrages et enseignes',
      details: [
        'Vitrines commerciales',
        'Enseignes lumineuses',
        'Glaces intérieures',
        'Miroirs et verrières'
      ]
    },
    {
      icon: 'fas fa-chart-line',
      title: 'Pertes d\'Exploitation',
      description: 'Maintien de votre activité après sinistre',
      details: [
        'Remboursement des charges fixes',
        'Compensation perte de bénéfice',
        'Frais supplémentaires d\'exploitation',
        'Reconstitution de l\'activité'
      ]
    }
  ];
}
