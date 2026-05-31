import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  form: any = {};
  editMode = false;
  editId = 0;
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
    this.http.get<any[]>('http://localhost:8080/api/technologies',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.technologies = [...data]; this.chargement = false; this.cdr.detectChanges(); },
      error: (err) => { this.erreur = 'Erreur ' + err.status; this.chargement = false; this.cdr.detectChanges(); }
    });
  }

  nouveau() {
    this.form = { nomTech: '' };
    this.editMode = false; this.showForm = true; this.message = ''; this.erreur = '';
  }

  editer(t: any) {
    this.form = { ...t }; this.editMode = true;
    this.editId = t.idTech; this.showForm = true;
  }

  sauvegarder() {
    if (this.editMode) {
      this.http.put<any>(`http://localhost:8080/api/technologies/${this.editId}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (updated) => {
          const i = this.technologies.findIndex(t => t.idTech === this.editId);
          if (i !== -1) this.technologies[i] = updated;
          this.technologies = [...this.technologies];
          this.showForm = false; this.message = 'Modifié !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>('http://localhost:8080/api/technologies',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (created) => {
          this.technologies = [...this.technologies, created];
          this.showForm = false; this.message = 'Créé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    }
  }

  supprimer(id: number) {
    if (confirm('Confirmer ?')) {
      this.http.delete(`http://localhost:8080/api/technologies/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.technologies = this.technologies.filter(t => t.idTech !== id);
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