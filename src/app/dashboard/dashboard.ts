import { Component, OnInit } from '@angular/core';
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
export class DashboardComponent implements OnInit {

  stats = { lots: 0, machines: 0, alertes: 0, fournisseurs: 0 };
  connexionOk = false;
  erreurConnexion = '';
  role = '';
  nom = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
  this.role = localStorage.getItem('role') || '';
  this.nom = localStorage.getItem('nom') || localStorage.getItem('login') || '';
  this.chargerStats();
  // Recharge toutes les 30 secondes
  setInterval(() => this.chargerStats(), 30000);
}

  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  testerConnexion() {
    this.http.get<any[]>('http://localhost:8080/api/fournisseurs',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.connexionOk = true;
        this.stats.fournisseurs = data.length;
        this.chargerStats();
      },
      error: (err) => {
        this.erreurConnexion = `Erreur ${err.status}: ${err.message}`;
      }
    });
  }

  chargerStats() {
    this.http.get<any[]>('http://localhost:8080/api/lots-production',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.stats.lots = data.length,
      error: () => {}
    });
    this.http.get<any[]>('http://localhost:8080/api/machines',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.stats.machines = data.length,
      error: () => {}
    });
  }
}