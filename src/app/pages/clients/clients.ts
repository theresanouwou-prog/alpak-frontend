import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-clients',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './clients.html',
  styleUrls: ['./clients.css']
})
export class ClientsComponent implements OnInit {

  clients: any[] = [];
  form: any = { codeClient: '', nomEntreprise: '', adresseLivraison: '' };
  editMode = false;
  editCode = '';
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
    this.http.get<any[]>('http://localhost:8080/api/clients',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => this.clients = data,
      error: () => this.erreur = 'Erreur'
    });
  }

  nouveau() {
    this.form = { codeClient: '', nomEntreprise: '', adresseLivraison: '' };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(c: any) {
    this.form = { ...c };
    this.editMode = true;
    this.editCode = c.codeClient;
    this.showForm = true;
  }

  sauvegarder() {
  if (this.editMode) {
    this.http.put(`http://localhost:8080/api/clients/${this.editCode}`,
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Client modifié !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  } else {
    this.http.post('http://localhost:8080/api/clients',
      this.form, { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.message = 'Client créé !';
        this.showForm = false;
        setTimeout(() => this.charger(), 300);
        setTimeout(() => this.message = '', 3000);
      },
      error: (err) => this.erreur = 'Erreur : ' + err.message
    });
  }
}

supprimer(code: string) {
  if (confirm('Confirmer ?')) {
    this.http.delete(`http://localhost:8080/api/clients/${code}`,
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