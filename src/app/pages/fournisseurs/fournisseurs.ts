import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-fournisseurs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './fournisseurs.html',
  styleUrls: ['./fournisseurs.css']
})
export class FournisseursComponent implements OnInit {

  fournisseurs: any[] = [];
  form: any = { codeFournisseur: '', nom: '', adresse: '', email: '', telephone: '' };
  editMode = false;
  editCode = '';
  showForm = false;
  message = '';
  erreur = '';

  constructor(private http: HttpClient) {}

  ngOnInit() { this.charger(); }
  recherche = '';

get fournisseursFiltres(): any[] {
  if (!this.recherche) return this.fournisseurs;
  const r = this.recherche.toLowerCase();
  return this.fournisseurs.filter(f =>
    f.codeFournisseur?.toLowerCase().includes(r) ||
    f.nom?.toLowerCase().includes(r) ||
    f.email?.toLowerCase().includes(r)
  );
}
  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/fournisseurs',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.fournisseurs = data,
      error: () => this.erreur = 'Erreur de chargement'
    });
  }

  nouveau() {
    this.form = { codeFournisseur: '', nom: '', adresse: '', email: '', telephone: '' };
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
    this.message = '';
    this.erreur = '';
  }

  sauvegarder() {
  if (this.editMode) {
    this.http.put(`http://localhost:8080/api/fournisseurs/${this.editCode}`,
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Modifié avec succès !';
        this.showForm = false;
        this.erreur = '';
        setTimeout(() => this.charger(), 300); // ← ajoute setTimeout
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => {
        this.erreur = 'Erreur : ' + (err.error?.message || err.message);
      }
    });
  } else {
    this.http.post('http://localhost:8080/api/fournisseurs',
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Créé avec succès !';
        this.showForm = false;
        this.erreur = '';
        setTimeout(() => this.charger(), 300); // ← ajoute setTimeout
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => {
        this.erreur = 'Erreur : ' + (err.error?.message || err.message);
      }
    });
  }
}

  supprimer(code: string) {
    if (confirm('Confirmer la suppression ?')) {
      this.http.delete(`http://localhost:8080/api/fournisseurs/${code}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => { this.message = 'Supprimé'; this.charger(); },
        error: () => this.erreur = 'Erreur de suppression'
      });
    }
  }

  annuler() { this.showForm = false; this.erreur = ''; }
}