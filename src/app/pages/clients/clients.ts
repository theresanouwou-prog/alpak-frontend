import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  form: any = {};
  editMode = false;
  editCode = '';
  showForm = false;
  message = '';
  erreur = '';
  chargement = false;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.charger(); }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.chargement = true;
    this.http.get<any[]>('http://localhost:8080/api/clients',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.clients = [...data]; this.chargement = false; this.cdr.detectChanges(); },
      error: (err) => { this.erreur = 'Erreur ' + err.status; this.chargement = false; this.cdr.detectChanges(); }
    });
  }

  nouveau() {
    this.form = { codeClient: '', nomEntreprise: '', adresseLivraison: '' };
    this.editMode = false; this.showForm = true; this.message = ''; this.erreur = '';
  }

  editer(c: any) {
    this.form = { ...c }; this.editMode = true;
    this.editCode = c.codeClient; this.showForm = true;
  }

  sauvegarder() {
    if (this.editMode) {
      this.http.put<any>(`http://localhost:8080/api/clients/${this.editCode}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (updated) => {
          const i = this.clients.findIndex(c => c.codeClient === this.editCode);
          if (i !== -1) this.clients[i] = updated;
          this.clients = [...this.clients];
          this.showForm = false; this.message = 'Modifié !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>('http://localhost:8080/api/clients',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (created) => {
          this.clients = [...this.clients, created];
          this.showForm = false; this.message = 'Créé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    }
  }

  supprimer(code: string) {
    if (confirm('Confirmer ?')) {
      this.http.delete(`http://localhost:8080/api/clients/${code}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.clients = this.clients.filter(c => c.codeClient !== code);
          this.message = 'Supprimé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    }
  }

  annuler() { this.showForm = false; this.erreur = ''; this.cdr.detectChanges(); }
}