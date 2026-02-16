import { Component, OnInit } from '@angular/core';
import { ContactsService } from '../../core/services/contacts.service';
import { AuditRequest } from '../../core/models/contact-message.model';
import { ExportService } from '../../core/services/export.service';

@Component({
  selector: 'app-audits-management',
  templateUrl: './audits-management.component.html',
  styleUrls: ['./audits-management.component.css']
})
export class AuditsManagementComponent implements OnInit {
  audits: AuditRequest[] = [];
  filteredAudits: AuditRequest[] = [];
  selectedAudit: AuditRequest | null = null;
  showModal = false;
  isLoading = true;

  // Filtres
  searchTerm = '';
  statusFilter: AuditRequest['status'] | 'all' = 'all';
  priorityFilter: AuditRequest['priority'] | 'all' = 'all';
  secteurFilter = 'all';

  // Statistiques
  stats = {
    total: 0,
    nouveau: 0,
    en_cours: 0,
    traite: 0,
    archive: 0
  };

  secteurs = [
    'Agriculture',
    'Agroalimentaire',
    'Commerce',
    'Construction / BTP',
    'Éducation',
    'Énergie',
    'Finance / Banque',
    'Hôtellerie / Restauration',
    'Immobilier',
    'Industrie',
    'Informatique / Technologies',
    'Santé',
    'Services',
    'Textile',
    'Transport / Logistique'
  ];

  constructor(
    private contactsService: ContactsService,
    private exportService: ExportService  // Ajouter
  ) { }
  ngOnInit(): void {
    this.loadAudits();
  }

  loadAudits(): void {
    this.isLoading = true;
    this.contactsService.getAudits().subscribe({
      next: (audits) => {
        this.audits = audits;
        this.filteredAudits = audits;
        this.calculateStats();
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des audits:', error);
        this.isLoading = false;
      }
    });
  }

  calculateStats(): void {
    this.stats = {
      total: this.audits.length,
      nouveau: this.audits.filter(a => a.status === 'nouveau').length,
      en_cours: this.audits.filter(a => a.status === 'en_cours').length,
      traite: this.audits.filter(a => a.status === 'traite').length,
      archive: this.audits.filter(a => a.status === 'archive').length
    };
  }

  applyFilters(): void {
    let filtered = [...this.audits];

    // Filtre par recherche
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(audit =>
        audit.nom.toLowerCase().includes(term) ||
        audit.prenom.toLowerCase().includes(term) ||
        audit.email.toLowerCase().includes(term) ||
        audit.societe.toLowerCase().includes(term) ||
        audit.telephone.includes(term)
      );
    }

    // Filtre par statut
    if (this.statusFilter !== 'all') {
      filtered = filtered.filter(audit => audit.status === this.statusFilter);
    }

    // Filtre par priorité
    if (this.priorityFilter !== 'all') {
      filtered = filtered.filter(audit => audit.priority === this.priorityFilter);
    }

    // Filtre par secteur
    if (this.secteurFilter !== 'all') {
      filtered = filtered.filter(audit => audit.secteurActivite === this.secteurFilter);
    }

    this.filteredAudits = filtered;
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.applyFilters();
  }

  onStatusFilterChange(status: AuditRequest['status'] | 'all'): void {
    this.statusFilter = status;
    this.applyFilters();
  }

  onPriorityFilterChange(priority: AuditRequest['priority'] | 'all'): void {
    this.priorityFilter = priority;
    this.applyFilters();
  }

  onSecteurFilterChange(secteur: string): void {
    this.secteurFilter = secteur;
    this.applyFilters();
  }

  viewDetails(audit: AuditRequest): void {
    this.selectedAudit = audit;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedAudit = null;
  }

  changeStatus(auditId: string, status: AuditRequest['status']): void {
    this.contactsService.updateAuditStatus(auditId, status).subscribe({
      next: () => {
        this.loadAudits();
      },
      error: (error) => {
        console.error('Erreur lors de la mise à jour du statut:', error);
      }
    });
  }

  deleteAudit(auditId: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette demande d\'audit ?')) {
      this.contactsService.deleteAudit(auditId).subscribe({
        next: () => {
          this.loadAudits();
          if (this.selectedAudit?.id === auditId) {
            this.closeModal();
          }
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
        }
      });
    }
  }

  getStatusLabel(status: AuditRequest['status']): string {
    const labels = {
      nouveau: 'Nouveau',
      en_cours: 'En cours',
      traite: 'Traité',
      archive: 'Archivé'
    };
    return labels[status];
  }

  getStatusClass(status: AuditRequest['status']): string {
    return `status-${status}`;
  }

  getPriorityLabel(priority: AuditRequest['priority']): string {
    const labels = {
      basse: 'Basse',
      normale: 'Normale',
      haute: 'Haute',
      urgente: 'Urgente'
    };
    return labels[priority];
  }

  getPriorityClass(priority: AuditRequest['priority']): string {
    return `priority-${priority}`;
  }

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

  getInsuranceTypesLabel(types: string[]): string {
    const labels: { [key: string]: string } = {
      'automobile': 'Auto',
      'multirisques': 'MR',
      'transport': 'Trans',
      'credit': 'Crédit',
      'chantier': 'Chantier',
      'dim': 'DIM',
      'accidents': 'Acc',
      'voyage': 'Voyage',
      'retraite': 'Retraite'
    };
    return types.map(t => labels[t] || t).join(', ');
  }


  exportToCSV(): void {
    if (this.filteredAudits.length === 0) {
      alert('Aucune demande d\'audit à exporter');
      return;
    }

    const confirmMessage = `Voulez-vous exporter ${this.filteredAudits.length} demande(s) d'audit ?`;
    if (confirm(confirmMessage)) {
      this.exportService.exportAuditsToCSV(this.filteredAudits);
    }
  }

  // Nouvelle méthode pour exporter en JSON
  exportToJSON(): void {
    if (this.filteredAudits.length === 0) {
      alert('Aucune demande d\'audit à exporter');
      return;
    }

    this.exportService.exportToJSON(this.filteredAudits, 'audits');
  }
}





