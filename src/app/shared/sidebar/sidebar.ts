import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent {

  constructor(private router: Router) {}

  menus = [
    { label: 'Dashboard', icon: 'bi-speedometer2', route: '/dashboard' },
    { label: 'Fournisseurs', icon: 'bi-truck', route: '/fournisseurs' },
    { label: 'Matières Premières', icon: 'bi-box-seam', route: '/matieres-premieres' },
    { label: 'Machines', icon: 'bi-gear', route: '/machines' },
    { label: 'Lots Production', icon: 'bi-layers', route: '/lots-production' },
    { label: 'Contrôle Qualité', icon: 'bi-clipboard-check', route: '/controles-qualite' },
    { label: 'Interventions', icon: 'bi-tools', route: '/interventions' },
    { label: 'Clients', icon: 'bi-people', route: '/clients' },
    { label: 'Expéditions', icon: 'bi-send', route: '/expeditions' },
    { label: 'Alertes', icon: 'bi-bell', route: '/alertes' },
  ];

  deconnexion() {
    localStorage.removeItem('token');
    this.router.navigate(['/login']);
  }
}