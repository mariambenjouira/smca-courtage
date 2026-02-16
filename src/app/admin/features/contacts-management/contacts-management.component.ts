import { Component, OnInit } from '@angular/core';
import { ContactsService } from '../../core/services/contacts.service';
import { ContactMessage } from '../../core/models/contact-message.model';
import { ExportService } from '../../core/services/export.service';
import { ExportFormat } from '../../shared/components/export-dropdown/export-dropdown.component';


@Component({
  selector: 'app-contacts-management',
  templateUrl: './contacts-management.component.html',
  styleUrls: ['./contacts-management.component.css']
})
export class ContactsManagementComponent implements OnInit {
  contacts: ContactMessage[] = [];
  filteredContacts: ContactMessage[] = [];
  selectedContact: ContactMessage | null = null;
  showModal = false;
  isLoading = true;

  // Filtres
  searchTerm = '';
  statusFilter: ContactMessage['status'] | 'all' = 'all';
  priorityFilter: ContactMessage['priority'] | 'all' = 'all';
  typeFilter = 'all';

  // Statistiques
  stats = {
    total: 0,
    nouveau: 0,
    en_cours: 0,
    traite: 0,
    archive: 0
  };

constructor(
    private contactsService: ContactsService,
    private exportService: ExportService  // Ajouter
  ) { }
  ngOnInit(): void {
    this.loadContacts();
  }

  loadContacts(): void {
    this.isLoading = true;
    this.contactsService.getContacts().subscribe({
      next: (contacts) => {
        this.contacts = contacts;
        this.filteredContacts = contacts;
        this.calculateStats();
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des contacts:', error);
        this.isLoading = false;
      }
    });
  }

  calculateStats(): void {
    this.stats = {
      total: this.contacts.length,
      nouveau: this.contacts.filter(c => c.status === 'nouveau').length,
      en_cours: this.contacts.filter(c => c.status === 'en_cours').length,
      traite: this.contacts.filter(c => c.status === 'traite').length,
      archive: this.contacts.filter(c => c.status === 'archive').length
    };
  }

  applyFilters(): void {
    let filtered = [...this.contacts];

    // Filtre par recherche
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(contact =>
        contact.nom.toLowerCase().includes(term) ||
        contact.email.toLowerCase().includes(term) ||
        (contact.societe && contact.societe.toLowerCase().includes(term)) ||
        contact.telephone.includes(term)
      );
    }

    // Filtre par statut
    if (this.statusFilter !== 'all') {
      filtered = filtered.filter(contact => contact.status === this.statusFilter);
    }

    // Filtre par priorité
    if (this.priorityFilter !== 'all') {
      filtered = filtered.filter(contact => contact.priority === this.priorityFilter);
    }

    // Filtre par type d'assurance
    if (this.typeFilter !== 'all') {
      filtered = filtered.filter(contact => contact.typeAssurance === this.typeFilter);
    }

    this.filteredContacts = filtered;
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.applyFilters();
  }

  onStatusFilterChange(status: ContactMessage['status'] | 'all'): void {
    this.statusFilter = status;
    this.applyFilters();
  }

  onPriorityFilterChange(priority: ContactMessage['priority'] | 'all'): void {
    this.priorityFilter = priority;
    this.applyFilters();
  }

  onTypeFilterChange(type: string): void {
    this.typeFilter = type;
    this.applyFilters();
  }

  viewDetails(contact: ContactMessage): void {
    this.selectedContact = contact;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedContact = null;
  }

  changeStatus(contactId: string, status: ContactMessage['status']): void {
    this.contactsService.updateContactStatus(contactId, status).subscribe({
      next: () => {
        this.loadContacts();
      },
      error: (error) => {
        console.error('Erreur lors de la mise à jour du statut:', error);
      }
    });
  }

  deleteContact(contactId: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer ce contact ?')) {
      this.contactsService.deleteContact(contactId).subscribe({
        next: () => {
          this.loadContacts();
          if (this.selectedContact?.id === contactId) {
            this.closeModal();
          }
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
        }
      });
    }
  }

  getStatusLabel(status: ContactMessage['status']): string {
    const labels = {
      nouveau: 'Nouveau',
      en_cours: 'En cours',
      traite: 'Traité',
      archive: 'Archivé'
    };
    return labels[status];
  }

  getStatusClass(status: ContactMessage['status']): string {
    return `status-${status}`;
  }

  getPriorityLabel(priority: ContactMessage['priority']): string {
    const labels = {
      basse: 'Basse',
      normale: 'Normale',
      haute: 'Haute',
      urgente: 'Urgente'
    };
    return labels[priority];
  }

  getPriorityClass(priority: ContactMessage['priority']): string {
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

  exportToCSV(): void {
    if (this.filteredContacts.length === 0) {
      alert('Aucun contact à exporter');
      return;
    }

    const confirmMessage = `Voulez-vous exporter ${this.filteredContacts.length} contact(s) ?`;
    if (confirm(confirmMessage)) {
      this.exportService.exportContactsToCSV(this.filteredContacts);
    }
  }

  // Nouvelle méthode pour exporter en JSON
  exportToJSON(): void {
    if (this.filteredContacts.length === 0) {
      alert('Aucun contact à exporter');
      return;
    }

    this.exportService.exportToJSON(this.filteredContacts, 'contacts');
  }

  // Méthode pour gérer les exports depuis le dropdown
  onExport(format: ExportFormat): void {
    if (this.filteredContacts.length === 0) {
      alert('Aucun contact à exporter');
      return;
    }

    const confirmMessage = `Voulez-vous exporter ${this.filteredContacts.length} contact(s) au format ${format.toUpperCase()} ?`;
    if (confirm(confirmMessage)) {
      switch (format) {
        case 'csv':
          this.exportService.exportContactsToCSV(this.filteredContacts);
          break;
        case 'json':
          this.exportService.exportToJSON(this.filteredContacts, 'contacts');
          break;
        case 'excel':
          // Excel export not implemented yet
          alert('L\'export Excel sera bientôt disponible');
          break;
      }
    }
  }
}







