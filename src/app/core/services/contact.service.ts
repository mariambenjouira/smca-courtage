import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ContactForm, AuditForm } from '../models/contact.model';

@Injectable({
  providedIn: 'root'
})
export class ContactService {
  private apiUrl = 'http://localhost:3000/api'; // À remplacer par votre API

  constructor(private http: HttpClient) { }

  sendContactForm(data: ContactForm): Observable<any> {
    return this.http.post(`${this.apiUrl}/contact`, data);
  }

  sendAuditRequest(data: AuditForm): Observable<any> {
    return this.http.post(`${this.apiUrl}/audit`, data);
  }

  // Pour la version sans backend, simuler l'envoi
  simulateContactSubmit(data: ContactForm): Promise<any> {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Contact form submitted:', data);
        resolve({ success: true, message: 'Message envoyé avec succès' });
      }, 1000);
    });
  }

  simulateAuditSubmit(data: AuditForm): Promise<any> {
    return new Promise((resolve) => {
      setTimeout(() => {
        console.log('Audit request submitted:', data);
        resolve({ success: true, message: 'Demande d\'audit envoyée avec succès' });
      }, 1000);
    });
  }
}
