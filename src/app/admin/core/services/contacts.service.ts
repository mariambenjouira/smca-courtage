import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { ContactMessage, AuditRequest } from '../models/contact-message.model';

@Injectable({
  providedIn: 'root'
})
export class ContactsService {
  private contactsSubject = new BehaviorSubject<ContactMessage[]>([]);
  private auditsSubject = new BehaviorSubject<AuditRequest[]>([]);

  constructor() {
    this.loadMockData();
  }

  private loadMockData(): void {
    // Données de test
    const mockContacts: ContactMessage[] = [
      {
        id: '1',
        nom: 'Ben Ali Mohamed',
        societe: 'Transport Express',
        telephone: '+216 98 123 456',
        email: 'mohamed.benali@example.com',
        typeAssurance: 'Assurance Automobile',
        message: 'Je souhaite obtenir un devis pour une flotte de 10 véhicules.',
        status: 'nouveau',
        priority: 'haute',
        createdAt: new Date(Date.now() - 1000 * 60 * 30)
      },
      {
        id: '2',
        nom: 'Mansour Sarah',
        societe: 'Clinique Médicale',
        telephone: '+216 22 456 789',
        email: 'sarah.mansour@example.com',
        typeAssurance: 'Package DIM',
        message: 'Besoin d\'une couverture santé pour 25 employés.',
        status: 'en_cours',
        priority: 'normale',
        createdAt: new Date(Date.now() - 1000 * 60 * 120),
        assignedTo: 'admin@smca.tn'
      }
    ];

    const mockAudits: AuditRequest[] = [
      {
        id: '1',
        nom: 'Trabelsi',
        prenom: 'Karim',
        societe: 'TechSolutions SARL',
        telephone: '+216 55 789 123',
        email: 'k.trabelsi@techsolutions.tn',
        secteurActivite: 'Informatique / Technologies',
        nombreEmployes: 50,
        typeAssurance: ['automobile', 'multirisques', 'dim'],
        messageComplementaire: 'Recherche une solution complète pour notre entreprise.',
        status: 'nouveau',
        priority: 'haute',
        createdAt: new Date(Date.now() - 1000 * 60 * 60)
      }
    ];

    this.contactsSubject.next(mockContacts);
    this.auditsSubject.next(mockAudits);
  }

  // Contacts
  getContacts(): Observable<ContactMessage[]> {
    return this.contactsSubject.asObservable();
  }

  getContactById(id: string): Observable<ContactMessage | undefined> {
    return this.contactsSubject.pipe(
      map(contacts => contacts.find(c => c.id === id))
    );
  }

  updateContactStatus(id: string, status: ContactMessage['status']): Observable<boolean> {
    const contacts = this.contactsSubject.value;
    const index = contacts.findIndex(c => c.id === id);
    
    if (index !== -1) {
      contacts[index] = {
        ...contacts[index],
        status,
        updatedAt: new Date()
      };
      this.contactsSubject.next([...contacts]);
      return of(true).pipe(delay(300));
    }
    
    return of(false);
  }

  deleteContact(id: string): Observable<boolean> {
    const contacts = this.contactsSubject.value;
    const filtered = contacts.filter(c => c.id !== id);
    this.contactsSubject.next(filtered);
    return of(true).pipe(delay(300));
  }

  // Audits
  getAudits(): Observable<AuditRequest[]> {
    return this.auditsSubject.asObservable();
  }

  getAuditById(id: string): Observable<AuditRequest | undefined> {
    return this.auditsSubject.pipe(
      map(audits => audits.find(a => a.id === id))
    );
  }

  updateAuditStatus(id: string, status: AuditRequest['status']): Observable<boolean> {
    const audits = this.auditsSubject.value;
    const index = audits.findIndex(a => a.id === id);
    
    if (index !== -1) {
      audits[index] = {
        ...audits[index],
        status,
        updatedAt: new Date()
      };
      this.auditsSubject.next([...audits]);
      return of(true).pipe(delay(300));
    }
    
    return of(false);
  }

  deleteAudit(id: string): Observable<boolean> {
    const audits = this.auditsSubject.value;
    const filtered = audits.filter(a => a.id !== id);
    this.auditsSubject.next(filtered);
    return of(true).pipe(delay(300));
  }
}