import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  form: any = {};
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';
  chargement = false;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.charger(); this.chargerMachines(); }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.chargement = true;
    this.http.get<any[]>('http://localhost:8080/api/interventions',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.interventions = [...data]; this.chargement = false; this.cdr.detectChanges(); },
      error: (err) => { this.erreur = 'Erreur ' + err.status; this.chargement = false; this.cdr.detectChanges(); }
    });
  }

  chargerMachines() {
    this.http.get<any[]>('http://localhost:8080/api/machines',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.machines = [...data]; this.cdr.detectChanges(); },
      error: () => {}
    });
  }

  nouveau() {
    this.form = { machine: null, dateHeure: '', description: '', pieceChangee: '' };
    this.editMode = false; this.showForm = true; this.message = ''; this.erreur = '';
  }

  editer(i: any) {
    this.form = { ...i }; this.editMode = true;
    this.editId = i.idPanne; this.showForm = true;
  }

  sauvegarder() {
    if (this.editMode) {
      this.http.put<any>(`http://localhost:8080/api/interventions/${this.editId}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (updated) => {
          const i = this.interventions.findIndex(x => x.idPanne === this.editId);
          if (i !== -1) this.interventions[i] = updated;
          this.interventions = [...this.interventions];
          this.showForm = false; this.message = 'Modifié !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>('http://localhost:8080/api/interventions',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (created) => {
          this.interventions = [...this.interventions, created];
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
      this.http.delete(`http://localhost:8080/api/interventions/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.interventions = this.interventions.filter(x => x.idPanne !== id);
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