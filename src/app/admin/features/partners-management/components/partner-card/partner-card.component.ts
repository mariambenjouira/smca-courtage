import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Partner } from '../../../../core/models/partner.model';

@Component({
  selector: 'app-partner-card',
  templateUrl: './partner-card.component.html',
  styleUrls: ['./partner-card.component.css']
})
export class PartnerCardComponent {
  @Input() partner!: Partner;
  @Input() isFirst = false;
  @Input() isLast = false;
  @Output() edit = new EventEmitter<Partner>();
  @Output() delete = new EventEmitter<Partner>();
  @Output() toggleStatus = new EventEmitter<Partner>();
  @Output() moveUp = new EventEmitter<Partner>();
  @Output() moveDown = new EventEmitter<Partner>();

  onEdit(): void {
    this.edit.emit(this.partner);
  }

  onDelete(): void {
    this.delete.emit(this.partner);
  }

  onToggleStatus(): void {
    this.toggleStatus.emit(this.partner);
  }

  onMoveUp(): void {
    this.moveUp.emit(this.partner);
  }

  onMoveDown(): void {
    this.moveDown.emit(this.partner);
  }

  formatDate(date: Date): string {
    return new Date(date).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  }
}