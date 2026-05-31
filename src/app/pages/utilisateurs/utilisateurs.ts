import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-utilisateurs',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule,
            SidebarComponent, NavbarComponent],
  templateUrl: './utilisateurs.html',
  styleUrls: ['./utilisateurs.css']
})
export class UtilisateursComponent implements OnInit {

  utilisateurs: any[] = [];
  form: any = {};
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';
  chargement = false;
  roles = ['MAGASINIER','OPERATEUR','CONTROLEUR',
           'LOGISTICIEN','MAINTENANCE','ADMIN_HSE'];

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
    this.http.get<any[]>('http://localhost:8080/api/utilisateurs',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => {
        this.utilisateurs = [...data];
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

  nouveau() {
    this.form = { nom: '', prenom: '', login: '',
                  motDePasse: '', role: 'OPERATEUR' };
    this.editMode = false;
    this.showForm = true;
    this.message = '';
    this.erreur = '';
  }

  editer(u: any) {
    this.form = { ...u, motDePasse: '' };
    this.editMode = true;
    this.editId = u.idUser;
    this.showForm = true;
  }

  sauvegarder() {
    if (!this.form.nom || !this.form.login) {
      this.erreur = 'Nom et Login obligatoires';
      return;
    }
    if (this.editMode) {
      this.http.put<any>(
        `http://localhost:8080/api/utilisateurs/${this.editId}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (updated) => {
          const i = this.utilisateurs.findIndex(
            u => u.idUser === this.editId);
          if (i !== -1) this.utilisateurs[i] = updated;
          this.utilisateurs = [...this.utilisateurs];
          this.showForm = false;
          this.message = 'Utilisateur modifié !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>(
        'http://localhost:8080/api/auth/register',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (created) => {
          this.utilisateurs = [...this.utilisateurs, created];
          this.showForm = false;
          this.message = 'Utilisateur créé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + (err.error?.erreur || err.status)
      });
    }
  }

  supprimer(id: number) {
    if (confirm('Confirmer la suppression ?')) {
      this.http.delete(
        `http://localhost:8080/api/utilisateurs/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.utilisateurs = this.utilisateurs.filter(
            u => u.idUser !== id);
          this.message = 'Supprimé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => {
          this.erreur = err.error?.erreur || 'Erreur: ' + err.status;
          this.cdr.detectChanges();
        }
      });
    }
  }

  annuler() { this.showForm = false; this.erreur = ''; this.cdr.detectChanges(); }

  getRoleBadge(role: string): string {
    const map: any = {
      'ADMIN_HSE': 'bg-danger',
      'OPERATEUR': 'bg-primary',
      'CONTROLEUR': 'bg-success',
      'MAGASINIER': 'bg-warning text-dark',
      'LOGISTICIEN': 'bg-info text-dark',
      'MAINTENANCE': 'bg-secondary'
    };
    return map[role] || 'bg-secondary';
  }
}