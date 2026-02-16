import { Component, Input, Output, EventEmitter } from '@angular/core';
import { AuditRequest } from '../../../../core/models/contact-message.model';

@Component({
  selector: 'app-audit-details-modal',
  templateUrl: './audit-details-modal.component.html',
  styleUrls: ['./audit-details-modal.component.css']
})
export class AuditDetailsModalComponent {
  @Input() audit!: AuditRequest;
  @Output() close = new EventEmitter<void>();
  @Output() statusChanged = new EventEmitter<{ id: string, status: AuditRequest['status'] }>();
  @Output() deleted = new EventEmitter<string>();

  insuranceTypeLabels: { [key: string]: string } = {
    'automobile': 'Assurance Automobile',
    'multirisques': 'Assurance Multirisques',
    'transport': 'Assurance Transport',
    'credit': 'Assurance Crédit',
    'chantier': 'Tous Risques Chantier',
    'dim': 'Package DIM',
    'accidents': 'Individuelle Accidents',
    'voyage': 'Assurance Voyage',
    'retraite': 'Épargne Retraite'
  };

  onClose(): void {
    this.close.emit();
  }

  onStatusChange(status: AuditRequest['status']): void {
    this.statusChanged.emit({ id: this.audit.id, status });
  }

  onDelete(): void {
    this.deleted.emit(this.audit.id);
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

  getPriorityLabel(priority: AuditRequest['priority']): string {
    const labels = {
      basse: 'Basse',
      normale: 'Normale',
      haute: 'Haute',
      urgente: 'Urgente'
    };
    return labels[priority];
  }

  getInsuranceTypeLabel(type: string): string {
    return this.insuranceTypeLabels[type] || type;
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}