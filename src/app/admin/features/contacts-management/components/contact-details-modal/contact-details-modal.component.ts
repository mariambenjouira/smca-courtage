import { Component, Input, Output, EventEmitter } from '@angular/core';
import { ContactMessage } from '../../../../core/models/contact-message.model';

@Component({
  selector: 'app-contact-details-modal',
  templateUrl: './contact-details-modal.component.html',
  styleUrls: ['./contact-details-modal.component.css']
})
export class ContactDetailsModalComponent {
  @Input() contact!: ContactMessage;
  @Output() close = new EventEmitter<void>();
  @Output() statusChanged = new EventEmitter<{ id: string, status: ContactMessage['status'] }>();
  @Output() deleted = new EventEmitter<string>();

  onClose(): void {
    this.close.emit();
  }

  onStatusChange(status: ContactMessage['status']): void {
    this.statusChanged.emit({ id: this.contact.id, status });
  }

  onDelete(): void {
    this.deleted.emit(this.contact.id);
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

  getPriorityLabel(priority: ContactMessage['priority']): string {
    const labels = {
      basse: 'Basse',
      normale: 'Normale',
      haute: 'Haute',
      urgente: 'Urgente'
    };
    return labels[priority];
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