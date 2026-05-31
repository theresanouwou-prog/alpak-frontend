import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  form: any = {};
  typesTests: any[] = [];
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';
  chargement = false;
  resultats = ['CONFORME', 'NON_CONFORME'];

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.charger(); this.chargerLots(); this.chargerTypesTests();}

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.chargement = true;
    this.http.get<any[]>('http://localhost:8080/api/controles-qualite',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.controles = [...data]; this.chargement = false; this.cdr.detectChanges(); },
      error: (err) => { this.erreur = 'Erreur ' + err.status; this.chargement = false; this.cdr.detectChanges(); }
    });
  }

  chargerLots() {
    this.http.get<any[]>('http://localhost:8080/api/lots-production',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.lots = [...data]; this.cdr.detectChanges(); },
      error: () => {}
    });
  }
  chargerTypesTests() {
  this.http.get<any[]>('http://localhost:8080/api/types-tests',
    { headers: this.getHeaders() }).subscribe({
    next: (data) => { this.typesTests = [...data]; this.cdr.detectChanges(); },
    error: () => {}
  });
}
  nouveau() {
    this.form = { lot: null,typeTest: null, valeurMesuree: 0, resultat: 'CONFORME', dateControle: '' };
    this.editMode = false; this.showForm = true; this.message = ''; this.erreur = '';
  }

  editer(c: any) {
    this.form = { ...c }; this.editMode = true;
    this.editId = c.idTest; this.showForm = true;
  }

  sauvegarder() {
    if (this.editMode) {
      this.http.put<any>(`http://localhost:8080/api/controles-qualite/${this.editId}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (updated) => {
          const i = this.controles.findIndex(c => c.idTest === this.editId);
          if (i !== -1) this.controles[i] = updated;
          this.controles = [...this.controles];
          this.showForm = false; this.message = 'Modifié !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>('http://localhost:8080/api/controles-qualite',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (created) => {
          this.controles = [...this.controles, created];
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
      this.http.delete(`http://localhost:8080/api/controles-qualite/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.controles = this.controles.filter(c => c.idTest !== id);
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