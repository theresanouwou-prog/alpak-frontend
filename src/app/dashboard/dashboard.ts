import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../shared/sidebar/sidebar';
import { NavbarComponent } from '../shared/navbar/navbar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit, OnDestroy {

  stats = { lots: 0, machines: 0, fournisseurs: 0, matieres: 0 };
  role = '';
  nom = '';
  private interval: any;

  raccourcis: any[] = [];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.role = localStorage.getItem('role') || '';
    this.nom = localStorage.getItem('login') || '';
    this.construireRaccourcis();
    this.chargerStats();
    this.interval = setInterval(() => this.chargerStats(), 10000);
  }

  ngOnDestroy() {
    if (this.interval) clearInterval(this.interval);
  }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  construireRaccourcis() {
    const r = this.role;
    const tous = [
      { label: 'Utilisateurs', icon: 'bi-people text-primary',
        route: '/utilisateurs', roles: ['ADMIN_HSE'],
        desc: 'Gérer les comptes' },
      { label: 'Fournisseurs', icon: 'bi-truck text-primary',
        route: '/fournisseurs', roles: ['ADMIN_HSE', 'MAGASINIER'],
        desc: 'Gérer les fournisseurs' },
      { label: 'Matières Premières', icon: 'bi-box-seam text-secondary',
        route: '/matieres-premieres', roles: ['ADMIN_HSE', 'MAGASINIER'],
        desc: 'Stocks et réceptions' },
      { label: 'Lots Production', icon: 'bi-layers text-primary',
        route: '/lots-production', roles: ['ADMIN_HSE', 'OPERATEUR'],
        desc: 'Gérer les lots' },
      { label: 'Contrôle Qualité', icon: 'bi-clipboard-check text-success',
        route: '/controles-qualite', roles: ['ADMIN_HSE', 'CONTROLEUR'],
        desc: 'Résultats des tests' },
      { label: 'Maintenance', icon: 'bi-tools text-warning',
        route: '/interventions', roles: ['ADMIN_HSE', 'MAINTENANCE'],
        desc: 'Interventions machines' },
      { label: 'Machines', icon: 'bi-gear text-secondary',
        route: '/machines', roles: ['ADMIN_HSE', 'MAINTENANCE'],
        desc: 'Parc machines' },
      { label: 'Clients', icon: 'bi-building text-info',
        route: '/clients', roles: ['ADMIN_HSE', 'LOGISTICIEN'],
        desc: 'Gérer les clients' },
      { label: 'Expéditions', icon: 'bi-send text-info',
        route: '/expeditions', roles: ['ADMIN_HSE', 'LOGISTICIEN'],
        desc: 'Livraisons clients' },
      { label: 'Alertes', icon: 'bi-bell text-danger',
        route: '/alertes', roles: ['ADMIN_HSE', 'OPERATEUR', 'CONTROLEUR',
                                    'MAGASINIER', 'MAINTENANCE', 'LOGISTICIEN'],
        desc: 'Notifications système' },
    ];
    this.raccourcis = tous.filter(rc => rc.roles.includes(r));
  }

  chargerStats() {
    this.http.get<any[]>('http://localhost:8080/api/lots-production',
      { headers: this.getHeaders() }).subscribe({
      next: (d) => { this.stats.lots = d.length; this.cdr.detectChanges(); },
      error: () => {}
    });
    this.http.get<any[]>('http://localhost:8080/api/machines',
      { headers: this.getHeaders() }).subscribe({
      next: (d) => { this.stats.machines = d.length; this.cdr.detectChanges(); },
      error: () => {}
    });
    this.http.get<any[]>('http://localhost:8080/api/fournisseurs',
      { headers: this.getHeaders() }).subscribe({
      next: (d) => { this.stats.fournisseurs = d.length; this.cdr.detectChanges(); },
      error: () => {}
    });
    this.http.get<any[]>('http://localhost:8080/api/matieres-premieres',
      { headers: this.getHeaders() }).subscribe({
      next: (d) => { this.stats.matieres = d.length; this.cdr.detectChanges(); },
      error: () => {}
    });
  }
}