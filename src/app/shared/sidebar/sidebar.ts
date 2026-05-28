import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './sidebar.html',
  styleUrls: ['./sidebar.css']
})
export class SidebarComponent implements OnInit {

  menus: any[] = [];
  role = '';
  login = '';
  nom = '';

  constructor(private router: Router) {}

  ngOnInit() {
    this.role = localStorage.getItem('role') || '';
    this.login = localStorage.getItem('login') || '';
    this.nom = localStorage.getItem('nom') || '';
    this.construireMenus();
  }

  construireMenus() {
    const r = this.role;
    const isAdmin = r === 'ADMIN_HSE';

    const tous = [
      {
        label: 'Dashboard',
        icon: 'bi-speedometer2',
        route: '/dashboard',
        visible: true
      },
      {
        label: 'Utilisateurs',
        icon: 'bi-person-gear',
        route: '/utilisateurs',
        visible: isAdmin
      },
      {
        label: 'Fournisseurs',
        icon: 'bi-truck',
        route: '/fournisseurs',
        visible: isAdmin || r === 'MAGASINIER'
      },
      {
        label: 'Matières Premières',
        icon: 'bi-box-seam',
        route: '/matieres-premieres',
        visible: isAdmin || r === 'MAGASINIER'
      },
      {
        label: 'Technologies',
        icon: 'bi-cpu',
        route: '/technologies',
        visible: isAdmin || r === 'MAINTENANCE'
      },
      {
        label: 'Machines',
        icon: 'bi-gear',
        route: '/machines',
        visible: isAdmin || r === 'MAINTENANCE'
      },
      {
        label: 'Lots Production',
        icon: 'bi-layers',
        route: '/lots-production',
        visible: isAdmin || r === 'OPERATEUR'
      },
      {
        label: 'Contrôle Qualité',
        icon: 'bi-clipboard-check',
        route: '/controles-qualite',
        visible: isAdmin || r === 'CONTROLEUR'
      },
      {
        label: 'Maintenance',
        icon: 'bi-tools',
        route: '/interventions',
        visible: isAdmin || r === 'MAINTENANCE'
      },
      {
        label: 'Clients',
        icon: 'bi-building',
        route: '/clients',
        visible: isAdmin || r === 'LOGISTICIEN'
      },
      {
        label: 'Expéditions',
        icon: 'bi-send',
        route: '/expeditions',
        visible: isAdmin || r === 'LOGISTICIEN'
      },
      {
        label: 'Alertes',
        icon: 'bi-bell',
        route: '/alertes',
        visible: true
      },
    ];

    this.menus = tous.filter(m => m.visible);
  }

  deconnexion() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}