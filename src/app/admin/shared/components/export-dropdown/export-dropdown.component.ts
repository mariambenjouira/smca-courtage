import { Component, Input, Output, EventEmitter } from '@angular/core';

export type ExportFormat = 'csv' | 'json' | 'excel';

@Component({
  selector: 'app-export-dropdown',
  templateUrl: './export-dropdown.component.html',
  styleUrls: ['./export-dropdown.component.css']
})
export class ExportDropdownComponent {
  @Input() dataCount = 0;
  @Output() export = new EventEmitter<ExportFormat>();

  showDropdown = false;

  toggleDropdown(): void {
    this.showDropdown = !this.showDropdown;
  }

  onExport(format: ExportFormat): void {
    this.export.emit(format);
    this.showDropdown = false;
  }

  closeDropdown(): void {
    this.showDropdown = false;
  }
}
