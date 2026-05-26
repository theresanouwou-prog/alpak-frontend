import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-controles-qualite',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './controles-qualite.html',
  styleUrls: ['./controles-qualite.css']
})
export class ControlesQualiteComponent implements OnInit {

  controles: any[] = [];
  lots: any[] = [];
  form: any = {
    lot: null,
    valeurMesuree: 0,
    resultat: 'CONFORME',
    dateControle: ''
  };
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';
  resultats = ['CONFORME', 'NON_CONFORME'];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.charger();
    this.chargerLots();
  }

  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/controles-qualite',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.controles = data,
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

  nouveau() {
    this.form = { lot: null, valeurMesuree: 0, resultat: 'CONFORME', dateControle: '' };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(c: any) {
    this.form = { ...c };
    this.editMode = true;
    this.editId = c.idTest;
    this.showForm = true;
  }

  sauvegarder() {
    if (this.editMode) {
      this.http.put(`http://localhost:8080/api/controles-qualite/${this.editId}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: () => { this.message = 'Modifié'; this.showForm = false; this.charger(); },
        error: () => this.erreur = 'Erreur'
      });
    } else {
      this.http.post('http://localhost:8080/api/controles-qualite',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: () => { this.message = 'Créé'; this.showForm = false; this.charger(); },
        error: () => this.erreur = 'Erreur'
      });
    }
  }

  supprimer(id: number) {
    if (confirm('Confirmer ?')) {
      this.http.delete(`http://localhost:8080/api/controles-qualite/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => { this.message = 'Supprimé'; this.charger(); },
        error: () => this.erreur = 'Erreur'
      });
    }
  }

  annuler() { this.showForm = false; }
}