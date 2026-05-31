import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-expeditions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,
            SidebarComponent, NavbarComponent],
  templateUrl: './expeditions.html',
  styleUrls: ['./expeditions.css']
})
export class ExpeditionsComponent implements OnInit {

  expeditions: any[] = [];
  lots: any[] = [];
  lotsValides: any[] = [];
  clients: any[] = [];
  form: any = {};
  showForm = false;
  showStock = false;
  message = '';
  erreur = '';
  chargement = false;
  stockDisponible = 0;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.charger();
    this.chargerLots();
    this.chargerClients();
  }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.chargement = true;
    this.http.get<any[]>('http://localhost:8080/api/expeditions',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.expeditions = [...data];
        this.chargement = false;
        this.cdr.detectChanges();
      },
      error: (err) => {
        this.erreur = 'Erreur ' + err.status;
        this.chargement = false;
        this.cdr.detectChanges();
      }
    });
  }

  chargerLots() {
    this.http.get<any[]>('http://localhost:8080/api/lots-production',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.lots = [...data];
        // Filtre uniquement les lots validés avec stock > 0
        this.lotsValides = data.filter(
          l => l.statut === 'VALIDE' && (l.quantiteEnStock || 0) > 0
        );
        this.cdr.detectChanges();
      },
      error: () => {}
    });
  }

  chargerClients() {
    this.http.get<any[]>('http://localhost:8080/api/clients',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.clients = [...data]; this.cdr.detectChanges(); },
      error: () => {}
    });
  }

  onLotChange() {
    if (this.form.lot) {
      this.stockDisponible = this.form.lot.quantiteEnStock || 0;
      this.cdr.detectChanges();
    }
  }

  voirStock() {
    this.chargerLots();
    this.showStock = true;
    this.cdr.detectChanges();
  }

  fermerStock() {
    this.showStock = false;
    this.cdr.detectChanges();
  }

  nouveau() {
    this.form = { lot: null, client: null, quantiteLivree: 0, dateEnvoi: '' };
    this.stockDisponible = 0;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  sauvegarder() {
    if (!this.form.lot || !this.form.client) {
      this.erreur = 'Lot et Client obligatoires';
      return;
    }
    if (this.form.quantiteLivree > this.stockDisponible) {
      this.erreur = `Stock insuffisant ! Disponible : ${this.stockDisponible}`;
      return;
    }
    this.http.post<any>('http://localhost:8080/api/expeditions',
      this.form, { headers: this.getHeaders() }).subscribe({
      next: (created) => {
        this.expeditions = [...this.expeditions, created];
        // Met à jour le stock local
        const lotIndex = this.lotsValides.findIndex(
          l => l.codeFabrication === this.form.lot.codeFabrication);
        if (lotIndex !== -1) {
          this.lotsValides[lotIndex].quantiteEnStock -= this.form.quantiteLivree;
          if (this.lotsValides[lotIndex].quantiteEnStock <= 0) {
            this.lotsValides.splice(lotIndex, 1);
          }
          this.lotsValides = [...this.lotsValides];
        }
        this.showForm = false;
        this.message = 'Expédition créée !';
        this.cdr.detectChanges();
        setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
      },
      error: (err) => {
        this.erreur = err.error?.erreur || 'Erreur: ' + err.status;
        this.cdr.detectChanges();
      }
    });
  }

  annuler() { this.showForm = false; this.erreur = ''; this.cdr.detectChanges(); }
}