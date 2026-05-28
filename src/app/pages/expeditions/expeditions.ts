import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-expeditions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './expeditions.html',
  styleUrls: ['./expeditions.css']
})
export class ExpeditionsComponent implements OnInit {

  expeditions: any[] = [];
  lots: any[] = [];
  clients: any[] = [];
  form: any = {
    lot: null,
    client: null,
    quantiteLivree: 0,
    dateEnvoi: ''
  };
  showForm = false;
  message = '';
  erreur = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.charger();
    this.chargerLots();
    this.chargerClients();
  }

  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/expeditions',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.expeditions = data,
      error: () => this.erreur = 'Erreur'
    });
  }

  chargerLots() {
    this.http.get<any[]>('http://localhost:8080/api/lots-production',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.lots = data,
      error: () => {}
    });
  }

  chargerClients() {
    this.http.get<any[]>('http://localhost:8080/api/clients',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.clients = data,
      error: () => {}
    });
  }

  nouveau() {
    this.form = { lot: null, client: null, quantiteLivree: 0, dateEnvoi: '' };
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  sauvegarder() {
  this.http.post('http://localhost:8080/api/expeditions',
    this.form, { headers: this.getHeaders() }).subscribe({
    next: () => {
      this.message = 'Expédition créée !';
      this.showForm = false;
      setTimeout(() => this.charger(), 300);
      setTimeout(() => this.message = '', 3000);
    },
    error: (err) => this.erreur = 'Erreur : ' + err.message
  });
}

  annuler() { this.showForm = false; }
}