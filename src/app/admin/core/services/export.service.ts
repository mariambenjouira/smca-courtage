import { Injectable } from '@angular/core';
import { ContactMessage, AuditRequest } from '../models/contact-message.model';
import { Partner } from '../models/partner.model';
import * as XLSX from 'xlsx';

@Injectable({
  providedIn: 'root'
})
export class ExportService {

  constructor() { }

  /* -----------------------------
     EXPORT CONTACTS EN CSV
  ------------------------------*/
  exportContactsToCSV(contacts: ContactMessage[]): void {
    const headers = [
      'ID', 'Nom', 'Société', 'Téléphone', 'Email', 
      'Type Assurance', 'Message', 'Statut', 'Priorité', 'Date création'
    ];
    
    const csvContent = [
      headers.join(','),
      ...contacts.map(contact => [
        contact.id,
        this.escapeCsvField(contact.nom),
        this.escapeCsvField(contact.societe || ''),
        this.escapeCsvField(contact.telephone),
        this.escapeCsvField(contact.email),
        this.escapeCsvField(contact.typeAssurance),
        this.escapeCsvField(contact.message),
        this.escapeCsvField(this.getStatusLabel(contact.status)),
        this.escapeCsvField(this.getPriorityLabel(contact.priority)),
        this.escapeCsvField(this.formatDate(contact.createdAt))
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `contacts_${this.getTimestamp()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* -----------------------------
     EXPORT CONTACTS EN EXCEL
  ------------------------------*/
  exportContactsToExcel(contacts: ContactMessage[]): void {
    const formattedData = contacts.map(contact => ({
      'ID': contact.id,
      'Nom': contact.nom,
      'Société': contact.societe || '',
      'Téléphone': contact.telephone,
      'Email': contact.email,
      'Type Assurance': contact.typeAssurance,
      'Message': contact.message,
      'Statut': this.getStatusLabel(contact.status),
      'Priorité': this.getPriorityLabel(contact.priority),
      'Date création': this.formatDate(contact.createdAt)
    }));

    const worksheet = XLSX.utils.json_to_sheet(formattedData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Contacts');

    const filename = `contacts_${this.getTimestamp()}.xlsx`;
    XLSX.writeFile(workbook, filename);
  }

  /* -----------------------------
     EXPORT STATS EN CSV
  ------------------------------*/
  exportStatsToCSV(stats: any[], filename: string): void {
    if (stats.length === 0) return;
    
    const headers = Object.keys(stats[0]);
    
    const csvContent = [
      headers.join(','),
      ...stats.map(stat => 
        headers.map(header => this.escapeCsvField(stat[header])).join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}_${this.getTimestamp()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* -----------------------------
     EXPORT AUDITS EN CSV
  ------------------------------*/
  exportAuditsToCSV(audits: AuditRequest[]): void {
    const headers = [
      'ID', 'Nom', 'Prénom', 'Société', 'Email', 'Téléphone', 
      'Secteur Activité', 'Type Assurance', 'Message Complémentaire', 'Statut', 'Priorité', 'Date création'
    ];
    
    const csvContent = [
      headers.join(','),
      ...audits.map(audit => [
        audit.id,
        this.escapeCsvField(audit.nom),
        this.escapeCsvField(audit.prenom),
        this.escapeCsvField(audit.societe),
        this.escapeCsvField(audit.email),
        this.escapeCsvField(audit.telephone),
        this.escapeCsvField(audit.secteurActivite),
        this.escapeCsvField(audit.typeAssurance.join('; ')),
        this.escapeCsvField(audit.messageComplementaire || ''),
        this.escapeCsvField(this.getStatusLabel(audit.status)),
        this.escapeCsvField(this.getPriorityLabel(audit.priority)),
        this.escapeCsvField(this.formatDate(audit.createdAt))
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `audits_${this.getTimestamp()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* -----------------------------
     EXPORT PARTNERS EN CSV
  ------------------------------*/
  exportPartnersToCSV(partners: Partner[]): void {
    const headers = [
      'ID', 'Nom', 'Type', 'Logo', 'Description', 'Site Web', 'Actif', 'Ordre Affichage', 'Date création'
    ];
    
    const csvContent = [
      headers.join(','),
      ...partners.map(partner => [
        partner.id,
        this.escapeCsvField(partner.name),
        this.escapeCsvField(partner.type),
        this.escapeCsvField(partner.logo),
        this.escapeCsvField(partner.description),
        this.escapeCsvField(partner.website || ''),
        this.escapeCsvField(partner.active.toString()),
        this.escapeCsvField(partner.displayOrder.toString()),
        this.escapeCsvField(this.formatDate(partner.createdAt))
      ].join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `partners_${this.getTimestamp()}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* -----------------------------
     EXPORT DATA EN JSON
  ------------------------------*/
  exportToJSON(data: any[], filename: string): void {
    const jsonContent = JSON.stringify(data, null, 2);
    const blob = new Blob([jsonContent], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = `${filename}_${this.getTimestamp()}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  /* -----------------------------
     HELPERS
  ------------------------------*/

  private escapeCsvField(field: string): string {
    if (field == null) return '';
    
    const stringField = String(field);
    
    // If the field contains comma, newline, or quotes, wrap in quotes and escape quotes
    if (stringField.includes(',') || stringField.includes('\n') || stringField.includes('"')) {
      return `"${stringField.replace(/"/g, '""')}"`;
    }
    
    return stringField;
  }

  private getStatusLabel(status: string): string {
    const labels: { [key: string]: string } = {
      nouveau: 'Nouveau',
      en_cours: 'En cours',
      traite: 'Traité',
      archive: 'Archivé'
    };
    return labels[status] || status;
  }

  private getPriorityLabel(priority: string): string {
    const labels: { [key: string]: string } = {
      basse: 'Basse',
      normale: 'Normale',
      haute: 'Haute',
      urgente: 'Urgente'
    };
    return labels[priority] || priority;
  }

  private formatDate(date: Date): string {
    const d = new Date(date);
    return `${d.toLocaleDateString()} ${d.toLocaleTimeString().slice(0,5)}`;
  }

  private getTimestamp(): string {
    const now = new Date();
    return now.toISOString().replace(/[-:]/g, '').split('.')[0];
  }
}
