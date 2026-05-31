import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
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
  form: any = {};
  editMode = false;
  editId = 0;
  showForm = false;
  message = '';
  erreur = '';
  chargement = false;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.charger(); this.chargerTechnologies(); }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.chargement = true;
    this.http.get<any[]>('http://localhost:8080/api/machines',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.machines = [...data]; this.chargement = false; this.cdr.detectChanges(); },
      error: (err) => { this.erreur = 'Erreur ' + err.status; this.chargement = false; this.cdr.detectChanges(); }
    });
  }

  chargerTechnologies() {
    this.http.get<any[]>('http://localhost:8080/api/technologies',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.technologies = [...data]; this.cdr.detectChanges(); },
      error: () => {}
    });
  }

  nouveau() {
    this.form = { nomMachine: '', numMoule: '', technologie: null };
    this.editMode = false; this.showForm = true; this.message = ''; this.erreur = '';
  }

  editer(m: any) {
    this.form = { ...m }; this.editMode = true;
    this.editId = m.idMachine; this.showForm = true;
  }

  sauvegarder() {
    if (this.editMode) {
      this.http.put<any>(`http://localhost:8080/api/machines/${this.editId}`,
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (updated) => {
          const i = this.machines.findIndex(m => m.idMachine === this.editId);
          if (i !== -1) this.machines[i] = updated;
          this.machines = [...this.machines];
          this.showForm = false; this.message = 'Modifié !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    } else {
      this.http.post<any>('http://localhost:8080/api/machines',
        this.form, { headers: this.getHeaders() }).subscribe({
        next: (created) => {
          this.machines = [...this.machines, created];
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
      this.http.delete(`http://localhost:8080/api/machines/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.machines = this.machines.filter(m => m.idMachine !== id);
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