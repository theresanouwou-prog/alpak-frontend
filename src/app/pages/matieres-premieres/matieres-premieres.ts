import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-matieres-premieres',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,
            SidebarComponent, NavbarComponent],
  templateUrl: './matieres-premieres.html',
  styleUrls: ['./matieres-premieres.css']
})
export class MatieresPremieresComponent implements OnInit {

  matieres: any[] = [];
  fournisseurs: any[] = [];
  form: any = {};
  editMode = false;
  editId = 0;
  showForm = false;
  showMagasin = false;
  message = '';
  erreur = '';
  chargement = false;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.charger();
    this.chargerFournisseurs();
  }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.chargement = true;
    this.http.get<any[]>('http://localhost:8080/api/matieres-premieres',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.matieres = [...data];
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

  chargerFournisseurs() {
    this.http.get<any[]>('http://localhost:8080/api/fournisseurs',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.fournisseurs = [...data]; this.cdr.detectChanges(); },
      error: () => {}
    });
  }

  voirMagasin() {
    this.charger();
    this.showMagasin = true;
    this.cdr.detectChanges();
  }

  fermerMagasin() {
    this.showMagasin = false;
    this.cdr.detectChanges();
  }

  matieresEnStock(): number {
    return this.matieres.filter(m => (m.quantiteStock || 0) >= 100).length;
  }

  matieresCritiques(): number {
    return this.matieres.filter(m => (m.quantiteStock || 0) < 100).length;
  }

  nouveau() {
    this.form = {
      nature: '', numLotFournisseur: '',
      quantiteRecue: 0, quantiteStock: 0, fournisseur: null
    };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(m: any) {
    this.form = { ...m };
    this.editMode = true;
    this.editId = m.idMp;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  sauvegarder() {
    if (this.editMode) {
      this.http.put<any>(
        `http://localhost:8080/api/matieres-premieres/${this.editId}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (updated) => {
          const i = this.matieres.findIndex(m => m.idMp === this.editId);
          if (i !== -1) this.matieres[i] = updated;
          this.matieres = [...this.matieres];
          this.showForm = false;
          this.message = 'Matière modifiée !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>(
        'http://localhost:8080/api/matieres-premieres',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (created) => {
          this.matieres = [...this.matieres, created];
          this.showForm = false;
          this.message = 'Matière créée !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    }
  }

  supprimer(id: number) {
    if (confirm('Confirmer la suppression ?')) {
      this.http.delete(
        `http://localhost:8080/api/matieres-premieres/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.matieres = this.matieres.filter(m => m.idMp !== id);
          this.message = 'Supprimé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => {
          this.erreur = err.error?.erreur || 'Erreur suppression: ' + err.status;
          this.cdr.detectChanges();
          setTimeout(() => { this.erreur = ''; this.cdr.detectChanges(); }, 5000);
        }
      });
    }
  }

  annuler() {
    this.showForm = false;
    this.erreur = '';
    this.cdr.detectChanges();
  }
}