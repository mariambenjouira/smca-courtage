import { Component } from '@angular/core';

@Component({
  selector: 'app-transport',
  templateUrl: './transport.component.html',
  styleUrls: ['./transport.component.css']
})
export class TransportComponent {
  transportTypes = [
    {
      icon: 'fas fa-ship',
      title: 'Facultés Maritimes',
      description: 'Assurance des marchandises transportées par voie maritime',
      coverages: [
        'Transport international de marchandises',
        'Tous risques FAP (Franc d\'Avaries Particulières)',
        'Avaries communes',
        'Frais de sauvetage',
        'Pertes et dommages'
      ]
    },
    {
      icon: 'fas fa-truck',
      title: 'Transport Terrestre',
      description: 'Couverture du transport routier en Tunisie',
      coverages: [
        'Transport de marchandises nationales',
        'Vol et détournement',
        'Accidents de la circulation',
        'Chargement et déchargement',
        'Entreposage temporaire'
      ]
    },
    {
      icon: 'fas fa-anchor',
      title: 'Corps de Navire',
      description: 'Assurance des navires et bateaux',
      coverages: [
        'Dommages au navire',
        'Collision et abordage',
        'Responsabilité civile',
        'Frais de renflouement',
        'Pertes totales'
      ]
    },
    {
      icon: 'fas fa-sailboat',
      title: 'Bateau de Plaisance',
      description: 'Protection de votre embarcation de loisirs',
      coverages: [
        'Dommages au bateau',
        'Vol et vandalisme',
        'Responsabilité civile',
        'Assistance maritime',
        'Équipement et accessoires'
      ]
    }
  ];
}
