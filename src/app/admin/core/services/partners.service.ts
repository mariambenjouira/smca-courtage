import { Injectable } from '@angular/core';
import { Observable, of, BehaviorSubject } from 'rxjs';
import { delay, map } from 'rxjs/operators';
import { Partner } from '../models/partner.model';

@Injectable({
  providedIn: 'root'
})
export class PartnersService {
  private partnersSubject = new BehaviorSubject<Partner[]>([]);

  constructor() {
    this.loadMockData();
  }

  private loadMockData(): void {
    const mockPartners: Partner[] = [
      {
        id: '1',
        name: 'STAR Assurances',
        type: 'Assurances Dommages',
        logo: 'assets/images/partners/star.png',
        description: 'Leader en assurance automobile et multirisques',
        website: 'https://www.star.com.tn',
        active: true,
        displayOrder: 1,
        createdAt: new Date('2020-01-15')
      },
      {
        id: '2',
        name: 'COMAR Assurances',
        type: 'Assurances Dommages & Personnes',
        logo: 'assets/images/partners/comar.png',
        description: 'Expertise en assurance transport et crédit',
        website: 'https://www.comar.com.tn',
        active: true,
        displayOrder: 2,
        createdAt: new Date('2020-02-20')
      }
    ];

    this.partnersSubject.next(mockPartners);
  }

  getPartners(): Observable<Partner[]> {
    return this.partnersSubject.asObservable();
  }

  getPartnerById(id: string): Observable<Partner | undefined> {
    return this.partnersSubject.pipe(
      map(partners => partners.find(p => p.id === id))
    );
  }

  addPartner(partner: Omit<Partner, 'id' | 'createdAt'>): Observable<Partner> {
    const newPartner: Partner = {
      ...partner,
      id: Date.now().toString(),
      createdAt: new Date()
    };

    const partners = [...this.partnersSubject.value, newPartner];
    this.partnersSubject.next(partners);
    
    return of(newPartner).pipe(delay(500));
  }

  updatePartner(id: string, updates: Partial<Partner>): Observable<Partner | null> {
    const partners = this.partnersSubject.value;
    const index = partners.findIndex(p => p.id === id);
    
    if (index !== -1) {
      partners[index] = {
        ...partners[index],
        ...updates,
        updatedAt: new Date()
      };
      this.partnersSubject.next([...partners]);
      return of(partners[index]).pipe(delay(500));
    }
    
    return of(null);
  }

  deletePartner(id: string): Observable<boolean> {
    const partners = this.partnersSubject.value;
    const filtered = partners.filter(p => p.id !== id);
    this.partnersSubject.next(filtered);
    return of(true).pipe(delay(300));
  }

  togglePartnerStatus(id: string): Observable<boolean> {
    const partners = this.partnersSubject.value;
    const index = partners.findIndex(p => p.id === id);
    
    if (index !== -1) {
      partners[index] = {
        ...partners[index],
        active: !partners[index].active,
        updatedAt: new Date()
      };
      this.partnersSubject.next([...partners]);
      return of(true).pipe(delay(300));
    }
    
    return of(false);
  }
}