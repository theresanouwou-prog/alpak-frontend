import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-technologies',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './technologies.html',
  styleUrls: ['./technologies.css']
})
export class TechnologiesComponent implements OnInit {

  technologies: any[] = [];
  form: any = { nomTech: '' };
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';

  constructor(private http: HttpClient) {}

  ngOnInit() { this.charger(); }

  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/technologies',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.technologies = data,
      error: () => this.erreur = 'Erreur de chargement'
    });
  }

  nouveau() {
    this.form = { nomTech: '' };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(t: any) {
    this.form = { ...t };
    this.editMode = true;
    this.editId = t.idTech;
    this.showForm = true;
  }

  sauvegarder() {
  if (this.editMode) {
    this.http.put(`http://localhost:8080/api/technologies/${this.editId}`,
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Technologie modifiée !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  } else {
    this.http.post('http://localhost:8080/api/technologies',
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Technologie créée !';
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
    this.http.delete(`http://localhost:8080/api/technologies/${id}`,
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
  annuler() { this.showForm = false; this.erreur = ''; }
}