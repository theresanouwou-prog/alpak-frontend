import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-lots-production',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './lots-production.html',
  styleUrls: ['./lots-production.css']
})
export class LotsProductionComponent implements OnInit {

  lots: any[] = [];
  machines: any[] = [];
  form: any = {
    codeFabrication: '',
    dateDebut: '',
    quantiteProduite: 0,
    statut: 'EN_COURS',
    machine: null
  };
  editMode = false;
  editCode = '';
  showForm = false;
  showQr = false;
  qrImage = '';
  qrCode = '';
  message = '';
  erreur = '';
  statuts = ['EN_COURS', 'VALIDE', 'REJETE'];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.charger();
    this.chargerMachines();
  }

  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }
  recherche = '';

get lotsFiltres(): any[] {
  if (!this.recherche) return this.lots;
  const r = this.recherche.toLowerCase();
  return this.lots.filter(l =>
    l.codeFabrication?.toLowerCase().includes(r) ||
    l.statut?.toLowerCase().includes(r) ||
    l.machine?.nomMachine?.toLowerCase().includes(r)
  );
}

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/lots-production',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.lots = data,
      error: () => this.erreur = 'Erreur de chargement'
    });
  }

  chargerMachines() {
    this.http.get<any[]>('http://localhost:8080/api/machines',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.machines = data,
      error: () => {}
    });
  }

  nouveau() {
    this.form = { codeFabrication: '', dateDebut: '', quantiteProduite: 0, statut: 'EN_COURS', machine: null };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(lot: any) {
    this.form = { ...lot };
    this.editMode = true;
    this.editCode = lot.codeFabrication;
    this.showForm = true;
  }

  sauvegarder() {
  if (this.editMode) {
    this.http.put(`http://localhost:8080/api/lots-production/${this.editCode}`,
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Lot modifié !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  } else {
    this.http.post('http://localhost:8080/api/lots-production',
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Lot créé !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  }
}

  voirQrCode(code: string) {
    this.qrCode = code;
    this.http.get(`http://localhost:8080/api/lots-production/${code}/qrcode`,
      { headers: this.getHeaders(), responseType: 'text' }).subscribe({
      next: (base64) => {
        this.qrImage = 'data:image/png;base64,' + base64;
        this.showQr = true;
      },
      error: () => this.erreur = 'Erreur QR Code'
    });
  }

  fermerQr() { this.showQr = false; this.qrImage = ''; }

  supprimer(code: string) {
  if (confirm('Confirmer la suppression ?')) {
    this.http.delete(`http://localhost:8080/api/lots-production/${code}`,
      { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Supprimé !';
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  }
}
  getBadgeClass(statut: string): string {
    if (statut === 'VALIDE') return 'bg-success';
    if (statut === 'REJETE') return 'bg-danger';
    return 'bg-warning text-dark';
  }

  annuler() { this.showForm = false; }
}