import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-interventions',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './interventions.html',
  styleUrls: ['./interventions.css']
})
export class InterventionComponent implements OnInit {

  interventions: any[] = [];
  machines: any[] = [];
  form: any = {
    machine: null,
    dateHeure: '',
    description: '',
    pieceChangee: ''
  };
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';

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

  charger() {
    this.http.get<any[]>('http://localhost:8080/api/interventions',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.interventions = data,
      error: () => this.erreur = 'Erreur'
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
    this.form = { machine: null, dateHeure: '', description: '', pieceChangee: '' };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(i: any) {
    this.form = { ...i };
    this.editMode = true;
    this.editId = i.idPanne;
    this.showForm = true;
  }

  sauvegarder() {
  if (this.editMode) {
    this.http.put(`http://localhost:8080/api/interventions/${this.editId}`,
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Intervention modifiée !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  } else {
    this.http.post('http://localhost:8080/api/interventions',
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Intervention créée !';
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
    this.http.delete(`http://localhost:8080/api/interventions/${id}`,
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