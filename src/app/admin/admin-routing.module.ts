import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AdminComponent } from './admin.component';
import { AdminGuard } from './core/guards/admin.guard';
import { LoginGuard } from './core/guards/login.guard';

const routes: Routes = [
  {
    path: '',
    component: AdminComponent,
    children: [
      {
        path: '',
        redirectTo: 'dashboard',
        pathMatch: 'full'
      },
      {
        path: 'login',
        loadChildren: () =>
          import('./features/login/login.module').then(m => m.LoginModule),
        canActivate: [LoginGuard]
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./features/dashboard/dashboard.module').then(m => m.DashboardModule),
        canActivate: [AdminGuard]
      },
      {
        path: 'contacts',
        loadChildren: () =>
          import('./features/contacts-management/contacts-management.module')
            .then(m => m.ContactsManagementModule),
        canActivate: [AdminGuard],
        data: { roles: ['admin', 'editor'] }
      },
      {
        path: 'partners',
        loadChildren: () =>
          import('./features/partners-management/partners-management.module')
            .then(m => m.PartnersManagementModule),
        canActivate: [AdminGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'content',
        loadChildren: () =>
          import('./features/content-management/content-management.module')
            .then(m => m.ContentManagementModule),
        canActivate: [AdminGuard],
        data: { roles: ['admin', 'editor'] }
      },
      {
        path: 'settings',
        loadChildren: () =>
          import('./features/settings/settings.module')
            .then(m => m.SettingsModule),
        canActivate: [AdminGuard],
        data: { roles: ['admin'] }
      },
      {
        path: 'audits',
        loadChildren: () =>
          import('./features/audits-management/audits-management.module')
            .then(m => m.AuditsManagementModule),
        canActivate: [AdminGuard],
        data: { roles: ['admin', 'editor'] }
      }
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class AdminRoutingModule {}
