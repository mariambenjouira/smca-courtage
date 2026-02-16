import { Component, OnInit } from '@angular/core';
import { ContentService, ServiceContent } from '../../../../core/services/content.service';

@Component({
  selector: 'app-services-content',
  templateUrl: './services-content.component.html',
  styleUrls: ['./services-content.component.css']
})
export class ServicesContentComponent implements OnInit {
  services: ServiceContent[] = [];
  selectedService: ServiceContent | null = null;
  isEditing = false;
  successMessage = '';
  errorMessage = '';

  constructor(private contentService: ContentService) { }

  ngOnInit(): void {
    this.loadServices();
  }

  loadServices(): void {
    this.contentService.getServices().subscribe(services => {
      this.services = services;
    });
  }

  editService(service: ServiceContent): void {
    this.selectedService = { ...service };
    this.isEditing = true;
  }

  cancelEdit(): void {
    this.selectedService = null;
    this.isEditing = false;
  }

  saveService(): void {
    if (!this.selectedService) return;

    this.contentService.updateService(this.selectedService).subscribe({
      next: () => {
        this.successMessage = 'Service mis à jour avec succès !';
        this.loadServices();
        this.cancelEdit();
        
        setTimeout(() => {
          this.successMessage = '';
        }, 3000);
      },
      error: (error) => {
        this.errorMessage = 'Erreur lors de la mise à jour du service';
      }
    });
  }

  toggleServiceStatus(service: ServiceContent): void {
    const updated = { ...service, active: !service.active };
    this.contentService.updateService(updated).subscribe({
      next: () => {
        this.loadServices();
      }
    });
  }

  addFeature(): void {
    if (this.selectedService) {
      this.selectedService.features.push('');
    }
  }

  removeFeature(index: number): void {
    if (this.selectedService) {
      this.selectedService.features.splice(index, 1);
    }
  }

  trackByIndex(index: number): number {
    return index;
  }
}