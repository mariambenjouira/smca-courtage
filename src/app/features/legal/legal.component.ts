import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'app-legal',
  templateUrl: './legal.component.html',
  styleUrls: ['./legal.component.css']
})
export class LegalComponent implements OnInit {

  legalInfo = {
    companyName: 'SMCA - Société de Courtage en Assurances',
    address: 'Adresse à définir, Tunis, Tunisie',
    phone: '+216 XX XXX XXX',
    email: 'contact@smca-courtage.tn',
    agrementNumber: 'N° d\'agrément : XXXXX',
    registrationNumber: 'Registre du Commerce : XXXXXXX',
    taxNumber: 'MF : XXXXXXX',
    director: 'Directeur de publication : [Nom à définir]'
  };

  sections = [
    {
      id: 'editeur',
      title: '1. Éditeur du site',
      icon: 'fas fa-building'
    },
    {
      id: 'hebergement',
      title: '2. Hébergement',
      icon: 'fas fa-server'
    },
    {
      id: 'propriete',
      title: '3. Propriété intellectuelle',
      icon: 'fas fa-copyright'
    },
    {
      id: 'donnees',
      title: '4. Protection des données personnelles',
      icon: 'fas fa-shield-alt'
    },
    {
      id: 'cookies',
      title: '5. Cookies',
      icon: 'fas fa-cookie-bite'
    },
    {
      id: 'responsabilite',
      title: '6. Limitation de responsabilité',
      icon: 'fas fa-exclamation-triangle'
    },
    {
      id: 'droit',
      title: '7. Droit applicable',
      icon: 'fas fa-gavel'
    }
  ];

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.setPageMetadata(
      'Mentions Légales - SMCA Courtage',
      'Mentions légales, conditions générales et politique de confidentialité de SMCA Courtage.',
      'mentions légales, CGU, confidentialité, RGPD'
    );
  }

  scrollToSection(sectionId: string): void {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }
  // Ajouter cette méthode dans la classe LegalComponent

getCurrentDate(): string {
  const options: Intl.DateTimeFormatOptions = { 
    year: 'numeric', 
    month: 'long', 
    day: 'numeric' 
  };
  return new Date().toLocaleDateString('fr-FR', options);
}
}
