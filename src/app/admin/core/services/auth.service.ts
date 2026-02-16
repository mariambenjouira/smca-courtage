import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { tap, delay } from 'rxjs/operators';
import { Router } from '@angular/router';
import { User, LoginCredentials, AuthResponse } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:3000/api/auth'; // À remplacer
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    this.loadUserFromStorage();
  }

  private loadUserFromStorage(): void {
    const userJson = localStorage.getItem('currentUser');
    if (userJson) {
      try {
        const user = JSON.parse(userJson);
        this.currentUserSubject.next(user);
      } catch (error) {
        console.error('Error loading user from storage:', error);
      }
    }
  }

  login(credentials: LoginCredentials): Observable<AuthResponse> {
    // Simulation pour la démo
    return this.simulateLogin(credentials);
    
    // Pour la production, utilisez :
    // return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials)
    //   .pipe(
    //     tap(response => this.handleAuthSuccess(response))
    //   );
  }

  private simulateLogin(credentials: LoginCredentials): Observable<AuthResponse> {
    // Données de test
    if (credentials.email === 'admin@smca.tn' && credentials.password === 'admin123') {
      const mockResponse: AuthResponse = {
        token: 'mock-jwt-token-' + Date.now(),
        user: {
          id: '1',
          email: 'admin@smca.tn',
          name: 'Administrateur SMCA',
          role: 'admin',
          avatar: 'assets/images/avatars/admin.png',
          createdAt: new Date(),
          lastLogin: new Date()
        }
      };

      return of(mockResponse).pipe(
        delay(1000),
        tap(response => this.handleAuthSuccess(response))
      );
    }

    throw new Error('Identifiants invalides');
  }

  private handleAuthSuccess(response: AuthResponse): void {
    localStorage.setItem('authToken', response.token);
    localStorage.setItem('currentUser', JSON.stringify(response.user));
    this.currentUserSubject.next(response.user);
  }

  logout(): void {
    localStorage.removeItem('authToken');
    localStorage.removeItem('currentUser');
    this.currentUserSubject.next(null);
    this.router.navigate(['/admin/login']);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem('authToken');
  }

  getCurrentUser(): User | null {
    return this.currentUserSubject.value;
  }

  getToken(): string | null {
    return localStorage.getItem('authToken');
  }
}