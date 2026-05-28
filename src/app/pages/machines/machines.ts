import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-machines',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './machines.html',
  styleUrls: ['./machines.css']
})
export class MachineComponent implements OnInit {

  machines: any[] = [];
  technologies: any[] = [];
  form: any = { nomMachine: '', numMoule: '', technologie: null };
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.charger();
    this.chargerTechnologies();
  }

  getHeaders() {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/machines',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.machines = data,
      error: () => this.erreur = 'Erreur de chargement'
    });
  }

  chargerTechnologies() {
    this.http.get<any[]>('http://localhost:8080/api/technologies',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.technologies = data,
      error: () => {}
    });
  }

  nouveau() {
    this.form = { nomMachine: '', numMoule: '', technologie: null };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(m: any) {
    this.form = { ...m };
    this.editMode = true;
    this.editId = m.idMachine;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  sauvegarder() {
  if (this.editMode) {
    this.http.put(`http://localhost:8080/api/machines/${this.editId}`,
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Machine modifiée !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  } else {
    this.http.post('http://localhost:8080/api/machines',
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Machine créée !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  }
}

supprimer(id: number) {
  if (confirm('Confirmer la suppression ?')) {
    this.http.delete(`http://localhost:8080/api/machines/${id}`,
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