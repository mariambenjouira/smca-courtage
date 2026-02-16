import { Component, OnInit } from '@angular/core';
import { PartnersService } from '../../core/services/partners.service';
import { Partner } from '../../core/models/partner.model';
import { ExportService } from '../../core/services/export.service';

@Component({
  selector: 'app-partners-management',
  templateUrl: './partners-management.component.html',
  styleUrls: ['./partners-management.component.css']
})
export class PartnersManagementComponent implements OnInit {
  partners: Partner[] = [];
  filteredPartners: Partner[] = [];
  selectedPartner: Partner | null = null;
  showModal = false;
  isEditMode = false;
  isLoading = true;

  // Filtres
  searchTerm = '';
  statusFilter: 'all' | 'active' | 'inactive' = 'all';
  typeFilter = 'all';

  // Statistiques
  stats = {
    total: 0,
    active: 0,
    inactive: 0
  };

  partnerTypes = [
    'Assurances Dommages',
    'Assurances Vie',
    'Assurances Personnes',
    'Assurances Takaful',
    'Assurances Mixtes'
  ];

  constructor(
    private partnersService: PartnersService,
    private exportService: ExportService  // Ajouter
  ) { }
  ngOnInit(): void {
    this.loadPartners();
  }

  loadPartners(): void {
    this.isLoading = true;
    this.partnersService.getPartners().subscribe({
      next: (partners) => {
        this.partners = partners.sort((a, b) => a.displayOrder - b.displayOrder);
        this.filteredPartners = this.partners;
        this.calculateStats();
        this.applyFilters();
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Erreur lors du chargement des partenaires:', error);
        this.isLoading = false;
      }
    });
  }

  calculateStats(): void {
    this.stats = {
      total: this.partners.length,
      active: this.partners.filter(p => p.active).length,
      inactive: this.partners.filter(p => !p.active).length
    };
  }

  applyFilters(): void {
    let filtered = [...this.partners];

    // Filtre par recherche
    if (this.searchTerm) {
      const term = this.searchTerm.toLowerCase();
      filtered = filtered.filter(partner =>
        partner.name.toLowerCase().includes(term) ||
        partner.type.toLowerCase().includes(term) ||
        partner.description.toLowerCase().includes(term)
      );
    }

    // Filtre par statut
    if (this.statusFilter === 'active') {
      filtered = filtered.filter(partner => partner.active);
    } else if (this.statusFilter === 'inactive') {
      filtered = filtered.filter(partner => !partner.active);
    }

    // Filtre par type
    if (this.typeFilter !== 'all') {
      filtered = filtered.filter(partner => partner.type === this.typeFilter);
    }

    this.filteredPartners = filtered;
  }

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.applyFilters();
  }

  onStatusFilterChange(status: 'all' | 'active' | 'inactive'): void {
    this.statusFilter = status;
    this.applyFilters();
  }

  onTypeFilterChange(type: string): void {
    this.typeFilter = type;
    this.applyFilters();
  }

  openAddModal(): void {
    this.selectedPartner = null;
    this.isEditMode = false;
    this.showModal = true;
  }

  openEditModal(partner: Partner): void {
    this.selectedPartner = partner;
    this.isEditMode = true;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.selectedPartner = null;
    this.isEditMode = false;
  }

  onPartnerSaved(): void {
    this.closeModal();
    this.loadPartners();
  }

  togglePartnerStatus(partner: Partner): void {
    this.partnersService.togglePartnerStatus(partner.id).subscribe({
      next: () => {
        this.loadPartners();
      },
      error: (error) => {
        console.error('Erreur lors du changement de statut:', error);
      }
    });
  }

  deletePartner(partner: Partner): void {
    const confirmMessage = `Êtes-vous sûr de vouloir supprimer le partenaire "${partner.name}" ?`;
    if (confirm(confirmMessage)) {
      this.partnersService.deletePartner(partner.id).subscribe({
        next: () => {
          this.loadPartners();
        },
        error: (error) => {
          console.error('Erreur lors de la suppression:', error);
        }
      });
    }
  }

  movePartner(partner: Partner, direction: 'up' | 'down'): void {
    const currentIndex = this.partners.findIndex(p => p.id === partner.id);
    const newIndex = direction === 'up' ? currentIndex - 1 : currentIndex + 1;

    if (newIndex >= 0 && newIndex < this.partners.length) {
      const targetPartner = this.partners[newIndex];
      
      // Échanger les displayOrder
      this.partnersService.updatePartner(partner.id, { displayOrder: targetPartner.displayOrder }).subscribe();
      this.partnersService.updatePartner(targetPartner.id, { displayOrder: partner.displayOrder }).subscribe({
        next: () => {
          this.loadPartners();
        }
      });
    }
  }



  exportToCSV(): void {
    if (this.filteredPartners.length === 0) {
      alert('Aucun partenaire à exporter');
      return;
    }

    const confirmMessage = `Voulez-vous exporter ${this.filteredPartners.length} partenaire(s) ?`;
    if (confirm(confirmMessage)) {
      this.exportService.exportPartnersToCSV(this.filteredPartners);
    }
  }

  // Nouvelle méthode pour exporter en JSON
  exportToJSON(): void {
    if (this.filteredPartners.length === 0) {
      alert('Aucun partenaire à exporter');
      return;
    }

    this.exportService.exportToJSON(this.filteredPartners, 'partenaires');
  }
}