import { Injectable } from '@angular/core';
import { 
  ActivatedRouteSnapshot, 
  RouterStateSnapshot, 
  Router,
  UrlTree 
} from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class AdminGuard {
  
  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    // Vérifier si l'utilisateur est authentifié
    if (this.authService.isAuthenticated()) {
      const currentUser = this.authService.getCurrentUser();
      
      // Vérifier le rôle si spécifié dans la route
      if (route.data['roles']) {
        const allowedRoles = route.data['roles'] as string[];
        
        if (currentUser && allowedRoles.includes(currentUser.role)) {
          return true;
        } else {
          // Rediriger vers le dashboard si le rôle n'est pas autorisé
          return this.router.createUrlTree(['/admin/dashboard']);
        }
      }
      
      // Si pas de rôle spécifié, autoriser l'accès
      return true;
    }
    
    // Sauvegarder l'URL tentée pour redirection après connexion
    const returnUrl = state.url;
    localStorage.setItem('returnUrl', returnUrl);
    
    // Rediriger vers la page de login
    return this.router.createUrlTree(['/admin/login']);
  }

  canActivateChild(
    childRoute: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    return this.canActivate(childRoute, state);
  }
}