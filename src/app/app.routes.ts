import { Routes } from '@angular/router';
import { AuthGuard } from './auth/guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', loadComponent: () =>
      import('./auth/login/login').then(m => m.LoginComponent) },
  { path: 'dashboard', loadComponent: () =>
      import('./dashboard/dashboard').then(m => m.DashboardComponent),
      canActivate: [AuthGuard] },
  { path: 'register', loadComponent: () =>
    import('./auth/register/register').then(m => m.RegisterComponent) },
  { path: 'fournisseurs', loadComponent: () =>
      import('./pages/fournisseurs/fournisseurs').then(m => m.FournisseursComponent),
      canActivate: [AuthGuard] },
  { path: 'matieres-premieres', loadComponent: () =>
      import('./pages/matieres-premieres/matieres-premieres').then(m => m.MatieresPremieresComponent),
      canActivate: [AuthGuard] },
      { path: 'technologies', loadComponent: () =>
    import('./pages/technologies/technologies').then(m => m.TechnologiesComponent),
    canActivate: [AuthGuard] },
  { path: 'machines', loadComponent: () =>
      import('./pages/machines/machines').then(m => m.MachineComponent),
      canActivate: [AuthGuard] },
  { path: 'lots-production', loadComponent: () =>
      import('./pages/lots-production/lots-production').then(m => m.LotsProductionComponent),
      canActivate: [AuthGuard] },
      { path: 'utilisateurs', loadComponent: () =>
    import('./pages/utilisateurs/utilisateurs').then(m => m.UtilisateursComponent),
    canActivate: [AuthGuard] },
  { path: 'controles-qualite', loadComponent: () =>
      import('./pages/controles-qualite/controles-qualite').then(m => m.ControlesQualiteComponent),
      canActivate: [AuthGuard] },
  { path: 'interventions', loadComponent: () =>
      import('./pages/interventions/interventions').then(m => m.InterventionComponent),
      canActivate: [AuthGuard] },
  { path: 'clients', loadComponent: () =>
      import('./pages/clients/clients').then(m => m.ClientsComponent),
      canActivate: [AuthGuard] },
  { path: 'expeditions', loadComponent: () =>
      import('./pages/expeditions/expeditions').then(m => m.ExpeditionsComponent),
      canActivate: [AuthGuard] },
  { path: 'alertes', loadComponent: () =>
      import('./pages/alertes/alertes').then(m => m.AlertesComponent),
      canActivate: [AuthGuard] },
      
  { path: '**', redirectTo: '/login' }
];