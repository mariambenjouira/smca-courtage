import { Component, OnInit } from '@angular/core';
import { DashboardService, DashboardStats, RecentActivity } from '../../core/services/dashboard.service';
import { ExportService } from '../../core/services/export.service';
import { ContactsService } from '../../core/services/contacts.service';
import { PartnersService } from '../../core/services/partners.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit {

  stats: DashboardStats | null = null;
  recentActivities: RecentActivity[] = [];
  isLoading = true;

  constructor(
    private dashboardService: DashboardService,
    private contactsService: ContactsService,
    private partnersService: PartnersService,
    private exportService: ExportService
  ) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  // ========================
  // Charger les données
  // ========================
  loadDashboardData(): void {
    this.isLoading = true;

    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
      },
      error: (error) => {
        console.error('Erreur stats:', error);
      }
    });

    this.dashboardService.getRecentActivities().subscribe({
      next: (activities) => {
        this.recentActivities = activities;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur activités:', error);
        this.isLoading = false;
      }
    });
  }

  // ========================
  // Time Ago
  // ========================
  getTimeAgo(date: Date): string {
    const now = new Date();
    const diffMs = now.getTime() - new Date(date).getTime();
    const diffMins = Math.floor(diffMs / 60000);

    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;

    const diffHours = Math.floor(diffMins / 60);
    if (diffHours < 24) return `Il y a ${diffHours}h`;

    const diffDays = Math.floor(diffHours / 24);
    return `Il y a ${diffDays}j`;
  }

  // ========================
  // EXPORTS
  // ========================
  exportAllData(): void {
    const confirmMessage = 'Voulez-vous exporter toutes les données (contacts, audits, partenaires) ?';

    if (confirm(confirmMessage)) {

      this.contactsService.getContacts().subscribe(contacts => {
        this.exportService.exportContactsToCSV(contacts);
      });

      this.contactsService.getAudits().subscribe(audits => {
        this.exportService.exportAuditsToCSV(audits);
      });

      this.partnersService.getPartners().subscribe(partners => {
        this.exportService.exportPartnersToCSV(partners);
      });

      alert('Exports lancés ! Vérifiez vos téléchargements.');
    }
  }

  exportStats(): void {
    const stats = [
      {
        categorie: 'Contacts',
        total: this.stats?.totalContacts || 0,
        nouveaux: this.stats?.newContacts || 0,
        tendance: `+${this.stats?.contactsTrend || 0}%`
      },
      {
        categorie: 'Audits',
        total: this.stats?.totalAudits || 0,
        nouveaux: this.stats?.newAudits || 0,
        tendance: `+${this.stats?.auditsTrend || 0}%`
      },
      {
        categorie: 'Partenaires',
        total: this.stats?.totalPartners || 0,
        actifs: this.stats?.activePartners || 0,
        tendance: 'Stable'
      }
    ];

    this.exportService.exportStatsToCSV(stats, 'statistiques_dashboard');
  }

}
