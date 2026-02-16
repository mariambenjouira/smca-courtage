import { Component } from '@angular/core';

@Component({
  selector: 'app-why-choose-section',
  templateUrl: './why-choose-section.component.html',
  styleUrls: ['./why-choose-section.component.css']
})
export class WhyChooseSectionComponent {
  reasons = [
    {
      icon: 'fas fa-award',
      title: '27 ans d\'expertise',
      description: 'Une expérience solide dans le courtage en assurances'
    },
    {
      icon: 'fas fa-search',
      title: 'Audit personnalisé',
      description: 'Analyse approfondie de vos besoins spécifiques'
    },
    {
      icon: 'fas fa-handshake',
      title: 'Négociation optimale',
      description: 'Les meilleures conditions du marché pour vous'
    },
    {
      icon: 'fas fa-life-ring',
      title: 'Accompagnement sinistres',
      description: 'Suivi jusqu\'au règlement définitif'
    },
    {
      icon: 'fas fa-network-wired',
      title: 'Réseau de partenaires',
      description: 'Collaboration avec les principales compagnies'
    }
  ];
}
