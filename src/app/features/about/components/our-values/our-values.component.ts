import { Component } from '@angular/core';

@Component({
  selector: 'app-our-values',
  templateUrl: './our-values.component.html',
  styleUrls: ['./our-values.component.css']
})
export class OurValuesComponent {
  values = [
    {
      icon: 'fas fa-gavel',
      title: 'Éthique',
      description: 'Respect strict des règles déontologiques et professionnelles'
    },
    {
      icon: 'fas fa-eye',
      title: 'Transparence',
      description: 'Communication claire et honnête avec nos clients'
    },
    {
      icon: 'fas fa-heart',
      title: 'Engagement',
      description: 'Dévouement total à la satisfaction de nos clients'
    },
    {
      icon: 'fas fa-users',
      title: 'Accompagnement',
      description: 'Présence à vos côtés à chaque étape'
    },
    {
      icon: 'fas fa-graduation-cap',
      title: 'Expertise',
      description: '27 ans d\'expérience au service de votre protection'
    }
  ];
}
