import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '',
    loadChildren: () => import('./features/home/home.module').then(m => m.HomeModule),
    data: { title: 'Accueil - SMCA Courtage' }
  },
  {
    path: 'a-propos',
    loadChildren: () => import('./features/about/about.module').then(m => m.AboutModule),
    data: { title: 'À Propos - SMCA Courtage' }
  },
  {
    path: 'assurances-dommages',
    loadChildren: () => import('./features/insurance-damage/insurance-damage.module').then(m => m.InsuranceDamageModule),
    data: { title: 'Assurances Dommages - SMCA Courtage' }
  },
  {
    path: 'assurances-personnes',
    loadChildren: () => import('./features/insurance-person/insurance-person.module').then(m => m.InsurancePersonModule),
    data: { title: 'Assurances de Personnes - SMCA Courtage' }
  },
  {
    path: 'audit-conseil',
    loadChildren: () => import('./features/audit/audit.module').then(m => m.AuditModule),
    data: { title: 'Audit & Conseil - SMCA Courtage' }
  },
  {
    path: 'partenaires',
    loadChildren: () => import('./features/partners/partners.module').then(m => m.PartnersModule),
    data: { title: 'Nos Partenaires - SMCA Courtage' }
  },
  {
    path: 'contact',
    loadChildren: () => import('./features/contact/contact.module').then(m => m.ContactModule),
    data: { title: 'Contact - SMCA Courtage' }
  },
  {
    path: 'mentions-legales',
    loadChildren: () => import('./features/legal/legal.module').then(m => m.LegalModule),
    data: { title: 'Mentions Légales - SMCA Courtage' }
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
    data: { title: 'Administration - SMCA Courtage' }
  },
  {
    path: '**',
    redirectTo: ''
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    scrollPositionRestoration: 'top',
    anchorScrolling: 'enabled',
    scrollOffset: [0, 64]
  })],
  exports: [RouterModule]
})
export class AppRoutingModule { }