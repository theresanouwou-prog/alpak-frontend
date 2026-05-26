import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-alertes',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './alertes.html',
  styleUrls: ['./alertes.css']
})
export class AlertesComponent implements OnInit {

  alertes: any[] = [];
  message = '';
  erreur = '';

  constructor(private http: HttpClient) {}

  ngOnInit() { this.charger(); }

  getHeaders() {
    return new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/alertes',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.alertes = data,
      error: () => this.erreur = 'Erreur de chargement'
    });
  }

  marquerLue(id: number) {
    this.http.put(`http://localhost:8080/api/alertes/${id}/lue`, {},
      { headers: this.getHeaders() }).subscribe({
      next: () => { this.message = 'Alerte marquée comme lue'; this.charger(); },
      error: () => this.erreur = 'Erreur'
    });
  }

  marquerToutesLues() {
    this.http.put('http://localhost:8080/api/alertes/tout-lire', {},
      { headers: this.getHeaders() }).subscribe({
      next: () => { this.message = 'Toutes les alertes lues'; this.charger(); },
      error: () => this.erreur = 'Erreur'
    });
  }

  supprimer(id: number) {
    if (confirm('Confirmer ?')) {
      this.http.delete(`http://localhost:8080/api/alertes/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => { this.message = 'Supprimé'; this.charger(); },
        error: () => this.erreur = 'Erreur'
      });
    }
  }

  getIcone(type: string): string {
    if (type === 'STOCK_BAS') return 'bi-box text-warning';
    if (type === 'LOT_NON_CONFORME') return 'bi-x-circle text-danger';
    if (type === 'MACHINE_EN_PANNE') return 'bi-gear text-danger';
    if (type === 'MAINTENANCE_REQUISE') return 'bi-tools text-warning';
    return 'bi-bell text-info';
  }
}