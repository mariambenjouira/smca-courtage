import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-info',
  templateUrl: './contact-info.component.html',
  styleUrls: ['./contact-info.component.css']
})
export class ContactInfoComponent {
  contactInfo = {
    address: {
      icon: 'fas fa-map-marker-alt',
      title: 'Adresse',
      content: 'Rue à définir, Tunis, Tunisie'
    },
    phone: {
      icon: 'fas fa-phone',
      title: 'Téléphone',
      content: '+216 XX XXX XXX'
    },
    email: {
      icon: 'fas fa-envelope',
      title: 'Email',
      content: 'contact@smca-courtage.tn'
    },
    hours: {
      icon: 'fas fa-clock',
      title: 'Horaires',
      content: 'Lun - Ven: 8h30 - 17h30',
      details: 'Samedi: Sur rendez-vous'
    }
  };

  socialLinks = [
    { icon: 'fab fa-facebook-f', url: '#', label: 'Facebook' },
    { icon: 'fab fa-linkedin-in', url: '#', label: 'LinkedIn' },
    { icon: 'fab fa-twitter', url: '#', label: 'Twitter' }
  ];
}
