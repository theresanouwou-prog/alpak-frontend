import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-matieres-premieres',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './matieres-premieres.html',
  styleUrls: ['./matieres-premieres.css']
})
export class MatieresPremieresComponent implements OnInit {

  matieres: any[] = [];
  fournisseurs: any[] = [];
  form: any = {
    nature: '',
    numLotFournisseur: '',
    quantiteRecue: 0,
    quantiteStock: 0,
    fournisseur: null
  };
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.charger();
    this.chargerFournisseurs();
  }

  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/matieres-premieres',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.matieres = data,
      error: () => this.erreur = 'Erreur'
    });
  }

  chargerFournisseurs() {
    this.http.get<any[]>('http://localhost:8080/api/fournisseurs',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.fournisseurs = data,
      error: () => {}
    });
  }

  nouveau() {
    this.form = { nature: '', numLotFournisseur: '', quantiteRecue: 0, quantiteStock: 0, fournisseur: null };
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
  }

 sauvegarder() {
  if (this.editMode) {
    this.http.put(`http://localhost:8080/api/matieres-premieres/${this.editId}`,
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Matière modifiée !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  } else {
    this.http.post('http://localhost:8080/api/matieres-premieres',
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Matière créée !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  }
}

supprimer(id: number) {
  if (confirm('Confirmer ?')) {
    this.http.delete(`http://localhost:8080/api/matieres-premieres/${id}`,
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
  annuler() { this.showForm = false; }
}