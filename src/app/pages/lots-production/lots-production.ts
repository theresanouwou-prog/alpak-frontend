import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  matieresDisponibles: any[] = [];
  matieresSelectionnees: {matiere: any, quantite: number}[] = [];
  recherche = '';
  chargement = false;
  form: any = {};
  editMode = false;
  editCode = '';
  showForm = false;
  showQr = false;
  qrImage = '';
  qrCode = '';
  message = '';
  erreur = '';
  statuts = ['EN_COURS', 'VALIDE', 'REJETE'];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.charger();
    this.chargerMachines();
    this.chargerMatieres();
  }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.chargement = true;
    this.http.get<any[]>('http://localhost:8080/api/lots-production',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.lots = [...data]; this.chargement = false; this.cdr.detectChanges(); },
      error: (err) => { this.erreur = 'Erreur ' + err.status; this.chargement = false; this.cdr.detectChanges(); }
    });
  }

  chargerMachines() {
    this.http.get<any[]>('http://localhost:8080/api/machines',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.machines = [...data]; this.cdr.detectChanges(); },
      error: () => {}
    });
  }

  chargerMatieres() {
    this.http.get<any[]>('http://localhost:8080/api/matieres-premieres',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.matieresDisponibles = [...data]; this.cdr.detectChanges(); },
      error: () => {}
    });
  }

  ajouterMatiere() {
    this.matieresSelectionnees = [...this.matieresSelectionnees, { matiere: null, quantite: 0 }];
    this.cdr.detectChanges();
  }

  retirerMatiere(index: number) {
    this.matieresSelectionnees = this.matieresSelectionnees.filter((_, i) => i !== index);
    this.cdr.detectChanges();
  }

  get lotsFiltres(): any[] {
    if (!this.recherche) return this.lots;
    const r = this.recherche.toLowerCase();
    return this.lots.filter(l =>
      l.codeFabrication?.toLowerCase().includes(r) ||
      l.statut?.toLowerCase().includes(r) ||
      l.machine?.nomMachine?.toLowerCase().includes(r)
    );
  }

  nouveau() {
    this.form = { codeFabrication: '', dateDebut: '', quantiteProduite: 0, statut: 'EN_COURS', machine: null };
    this.matieresSelectionnees = [];
    this.editMode = false; this.showForm = true; this.message = ''; this.erreur = '';
  }

  editer(lot: any) {
    this.form = { ...lot }; this.editMode = true;
    this.editCode = lot.codeFabrication;
    this.matieresSelectionnees = (lot.matieresConsommees || []).map((m: any) => ({ matiere: m, quantite: 0 }));
    this.showForm = true;
  }

  sauvegarder() {
    this.form.matieresConsommees = this.matieresSelectionnees
      .filter(ms => ms.matiere !== null).map(ms => ms.matiere);

    if (this.editMode) {
      this.http.put<any>(`http://localhost:8080/api/lots-production/${this.editCode}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (updated) => {
          const i = this.lots.findIndex(l => l.codeFabrication === this.editCode);
          if (i !== -1) this.lots[i] = updated;
          this.lots = [...this.lots];
          this.showForm = false; this.message = 'Lot modifié !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>('http://localhost:8080/api/lots-production',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (created) => {
          this.lots = [...this.lots, created];
          this.showForm = false; this.message = 'Lot créé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    }
  }
showMagasin = false;

voirMagasin() {
  this.charger();
  this.showMagasin = true;
  this.cdr.detectChanges();
}

fermerMagasin() {
  this.showMagasin = false;
  this.cdr.detectChanges();
}

getLotsValides(): any[] {
  return this.lots.filter(l => l.statut === 'VALIDE');
}

getLotsEnCours(): any[] {
  return this.lots.filter(l => l.statut === 'EN_COURS');
}
  voirQrCode(code: string) {
    this.qrCode = code;
    this.http.get(`http://localhost:8080/api/lots-production/${code}/qrcode`,
      { headers: this.getHeaders(), responseType: 'text' }).subscribe({
      next: (base64) => { this.qrImage = 'data:image/png;base64,' + base64; this.showQr = true; this.cdr.detectChanges(); },
      error: () => this.erreur = 'Erreur QR Code'
    });
  }

  fermerQr() { this.showQr = false; this.qrImage = ''; this.cdr.detectChanges(); }

  supprimer(code: string) {
    if (confirm('Confirmer ?')) {
      this.http.delete(`http://localhost:8080/api/lots-production/${code}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.lots = this.lots.filter(l => l.codeFabrication !== code);
          this.message = 'Supprimé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    }
  }

  getBadgeClass(statut: string): string {
    if (statut === 'VALIDE') return 'bg-success';
    if (statut === 'REJETE') return 'bg-danger';
    return 'bg-warning text-dark';
  }

  annuler() { this.showForm = false; this.erreur = ''; this.cdr.detectChanges(); }
}