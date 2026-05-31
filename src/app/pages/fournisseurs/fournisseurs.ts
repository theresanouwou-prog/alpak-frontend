import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-fournisseurs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,
            SidebarComponent, NavbarComponent],
  templateUrl: './fournisseurs.html',
  styleUrls: ['./fournisseurs.css']
})
export class FournisseursComponent implements OnInit {

  fournisseurs: any[] = [];
  recherche = '';
  form: any = {};
  editMode = false;
  editCode = '';
  showForm = false;
  message = '';
  erreur = '';
  chargement = false;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef // ← ajoute ceci
  ) {}

  ngOnInit() {
    this.charger();
  }

  getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  charger() {
    this.chargement = true;
    this.erreur = '';
    this.http.get<any[]>(
      'http://localhost:8080/api/fournisseurs',
      { headers: this.getHeaders() }
    ).subscribe({
      next: (data) => {
        this.fournisseurs = [...data]; // ← spread pour forcer la détection
        this.chargement = false;
        this.cdr.detectChanges(); // ← force la mise à jour de l'affichage
      },
      error: (err) => {
        this.erreur = 'Erreur ' + err.status;
        this.chargement = false;
        this.cdr.detectChanges();
      }
    });
  }

  get fournisseursFiltres(): any[] {
    if (!this.recherche) return this.fournisseurs;
    const r = this.recherche.toLowerCase();
    return this.fournisseurs.filter(f =>
      f.codeFournisseur?.toLowerCase().includes(r) ||
      f.nom?.toLowerCase().includes(r)
    );
  }

  nouveau() {
    this.form = {
      codeFournisseur: '', nom: '',
      adresse: '', email: '', telephone: ''
    };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(f: any) {
    this.form = { ...f };
    this.editMode = true;
    this.editCode = f.codeFournisseur;
    this.showForm = true;
  }

  sauvegarder() {
    if (!this.form.codeFournisseur || !this.form.nom) {
      this.erreur = 'Code et Nom obligatoires';
      return;
    }
    if (this.editMode) {
      this.http.put<any>(
        `http://localhost:8080/api/fournisseurs/${this.editCode}`,
        this.form, { headers: this.getHeaders() }
      ).subscribe({
        next: (updated) => {
          const i = this.fournisseurs.findIndex(
            f => f.codeFournisseur === this.editCode);
          if (i !== -1) this.fournisseurs[i] = updated;
          this.fournisseurs = [...this.fournisseurs];
          this.showForm = false;
          this.message = 'Modifié !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>(
        'http://localhost:8080/api/fournisseurs',
        this.form, { headers: this.getHeaders() }
      ).subscribe({
        next: (created) => {
          this.fournisseurs = [...this.fournisseurs, created];
          this.showForm = false;
          this.message = 'Créé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    }
  }

  supprimer(code: string) {
  if (confirm('Confirmer la suppression ?')) {
    this.http.delete(
      `http://localhost:8080/api/fournisseurs/${code}`,
      { headers: this.getHeaders() }
    ).subscribe({
      next: () => {
        this.fournisseurs = this.fournisseurs.filter(
          f => f.codeFournisseur !== code);
        this.message = 'Supprimé avec succès !';
        this.cdr.detectChanges();
        setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
      },
      error: (err) => {
        // Affiche le message d'erreur du backend
        this.erreur = err.error?.message ||
                      err.error?.erreur ||
                      'Suppression impossible — vérifiez les dépendances';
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