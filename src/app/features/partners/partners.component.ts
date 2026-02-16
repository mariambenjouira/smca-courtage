import { Component, OnInit } from '@angular/core';
import { SeoService } from 'src/app/core/services/seo.service';

@Component({
  selector: 'app-partners',
  templateUrl: './partners.component.html',
  styleUrls: ['./partners.component.css']
})
export class PartnersComponent implements OnInit {
  
  partners = [
    {
      name: 'STAR Assurances',
      type: 'Assurances Dommages',
      logo: 'assets/images/partners/star.png',
      description: 'Leader en assurance automobile et multirisques'
    },
    {
      name: 'COMAR Assurances',
      type: 'Assurances Dommages & Personnes',
      logo: 'assets/images/partners/comar.png',
      description: 'Expertise en assurance transport et crédit'
    },
    {
      name: 'GAT Assurances',
      type: 'Assurances Dommages',
      logo: 'assets/images/partners/gat.png',
      description: 'Spécialiste en assurance entreprise'
    },
    {
      name: 'MAGHREBIA',
      type: 'Assurances Vie & Capitalisation',
      logo: 'assets/images/partners/maghrebia.png',
      description: 'Solutions d\'épargne et prévoyance'
    },
    {
      name: 'LLOYD Tunisien',
      type: 'Assurances Dommages',
      logo: 'assets/images/partners/lloyd.png',
      description: 'Couverture tous risques chantier'
    },
    {
      name: 'Assurances SALIM',
      type: 'Assurances Takaful',
      logo: 'assets/images/partners/salim.png',
      description: 'Assurance islamique conforme à la Charia'
    },
    {
      name: 'CARTE Assurances',
      type: 'Assurances Vie',
      logo: 'assets/images/partners/carte.png',
      description: 'Prévoyance et santé'
    },
    {
      name: 'CTAMA',
      type: 'Assurances Dommages',
      logo: 'assets/images/partners/ctama.png',
      description: 'Assurance agricole et multirisques'
    }
  ];

  statistics = [
    {
      icon: 'fas fa-handshake',
      number: '8+',
      label: 'Compagnies partenaires'
    },
    {
      icon: 'fas fa-calendar-alt',
      number: '27',
      label: 'Années d\'expérience'
    },
    {
      icon: 'fas fa-users',
      number: '500+',
      label: 'Clients satisfaits'
    },
    {
      icon: 'fas fa-award',
      number: '100%',
      label: 'Taux de satisfaction'
    }
  ];

  advantages = [
    {
      icon: 'fas fa-search',
      title: 'Comparaison objective',
      description: 'Nous analysons les offres de toutes nos compagnies partenaires pour vous proposer la meilleure solution'
    },
    {
      icon: 'fas fa-balance-scale',
      title: 'Négociation optimale',
      description: 'Notre réseau nous permet de négocier les meilleures conditions tarifaires et contractuelles'
    },
    {
      icon: 'fas fa-shield-alt',
      title: 'Sécurité garantie',
      description: 'Collaboration uniquement avec des compagnies agréées et reconnues sur le marché tunisien'
    },
    {
      icon: 'fas fa-sync-alt',
      title: 'Flexibilité',
      description: 'Possibilité de changer de compagnie facilement si vos besoins évoluent'
    }
  ];

  constructor(private seoService: SeoService) { }

  ngOnInit(): void {
    this.seoService.setPageMetadata(
      'Nos Partenaires - SMCA Courtage',
      'SMCA collabore avec les principales compagnies d\'assurances en Tunisie pour vous offrir les meilleures solutions.',
      'partenaires assurance, compagnies assurance tunisie, réseau courtage'
    );
  }
}
