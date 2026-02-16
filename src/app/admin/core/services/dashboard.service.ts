import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';
import { delay } from 'rxjs/operators';

export interface DashboardStats {
  totalContacts: number;
  newContacts: number;
  totalAudits: number;
  newAudits: number;
  totalPartners: number;
  activePartners: number;
  contactsTrend: number;
  auditsTrend: number;
}

export interface RecentActivity {
  id: string;
  type: 'contact' | 'audit' | 'partner';
  title: string;
  description: string;
  timestamp: Date;
  icon: string;
  color: string;
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor() { }

  getStats(): Observable<DashboardStats> {
    // Simulation - à remplacer par un vrai appel API
    const mockStats: DashboardStats = {
      totalContacts: 245,
      newContacts: 12,
      totalAudits: 89,
      newAudits: 5,
      totalPartners: 8,
      activePartners: 8,
      contactsTrend: 15.3,
      auditsTrend: 8.7
    };

    return of(mockStats).pipe(delay(500));
  }

  getRecentActivities(): Observable<RecentActivity[]> {
    const mockActivities: RecentActivity[] = [
      {
        id: '1',
        type: 'contact',
        title: 'Nouveau message de contact',
        description: 'Mohamed Ben Ali - Assurance Automobile',
        timestamp: new Date(Date.now() - 1000 * 60 * 15),
        icon: 'fas fa-envelope',
        color: '#003d82'
      },
      {
        id: '2',
        type: 'audit',
        title: 'Nouvelle demande d\'audit',
        description: 'Entreprise TechSolutions - 50 employés',
        timestamp: new Date(Date.now() - 1000 * 60 * 45),
        icon: 'fas fa-clipboard-check',
        color: '#28a745'
      },
      {
        id: '3',
        type: 'contact',
        title: 'Message traité',
        description: 'Sarah Mansour - Assurance Santé',
        timestamp: new Date(Date.now() - 1000 * 60 * 120),
        icon: 'fas fa-check-circle',
        color: '#17a2b8'
      },
      {
        id: '4',
        type: 'partner',
        title: 'Partenaire mis à jour',
        description: 'STAR Assurances - Logo modifié',
        timestamp: new Date(Date.now() - 1000 * 60 * 180),
        icon: 'fas fa-handshake',
        color: '#ffc107'
      }
    ];

    return of(mockActivities).pipe(delay(500));
  }
}