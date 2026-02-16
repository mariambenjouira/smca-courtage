import { Injectable } from '@angular/core';
import {
  HttpRequest,
  HttpHandler,
  HttpEvent,
  HttpInterceptor,
  HttpErrorResponse
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    
    // Récupérer le token
    const token = this.authService.getToken();
    
    // Cloner la requête et ajouter le header Authorization si le token existe
    if (token) {
      request = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
    }
    
    // Gérer les erreurs
    return next.handle(request).pipe(
      catchError((error: HttpErrorResponse) => {
        
        // Si erreur 401 (Non autorisé), déconnecter l'utilisateur
        if (error.status === 401) {
          this.authService.logout();
          this.router.navigate(['/admin/login']);
        }
        
        // Si erreur 403 (Interdit), rediriger vers le dashboard
        if (error.status === 403) {
          this.router.navigate(['/admin/dashboard']);
        }
        
        return throwError(() => error);
      })
    );
  }
}