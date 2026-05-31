import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../../shared/sidebar/sidebar';
import { NavbarComponent } from '../../shared/navbar/navbar';

@Component({
  selector: 'app-alertes',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './alertes.html',
  styleUrls: ['./alertes.css']
})
export class AlertesComponent implements OnInit {

  alertes: any[] = [];
  message = '';
  erreur = '';
  chargement = false;

  constructor(private http: HttpClient, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.charger(); }

  getHeaders(): HttpHeaders {
    return new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  charger() {
    this.chargement = true;
    this.http.get<any[]>('http://localhost:8080/api/alertes',
      { headers: this.getHeaders() }).subscribe({
      next: (data) => { this.alertes = [...data]; this.chargement = false; this.cdr.detectChanges(); },
      error: (err) => { this.erreur = 'Erreur ' + err.status; this.chargement = false; this.cdr.detectChanges(); }
    });
  }

  marquerLue(id: number) {
    this.http.put<any>(`http://localhost:8080/api/alertes/${id}/lue`, {},
      { headers: this.getHeaders() }).subscribe({
      next: (updated) => {
        const i = this.alertes.findIndex(a => a.id === id);
        if (i !== -1) this.alertes[i] = updated;
        this.alertes = [...this.alertes];
        this.message = 'Alerte lue !';
        this.cdr.detectChanges();
        setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
      },
      error: (err) => this.erreur = 'Erreur: ' + err.status
    });
  }

  marquerToutesLues() {
    this.http.put('http://localhost:8080/api/alertes/tout-lire', {},
      { headers: this.getHeaders() }).subscribe({
      next: () => {
        this.alertes = this.alertes.map(a => ({ ...a, lue: true }));
        this.message = 'Toutes lues !';
        this.cdr.detectChanges();
        setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
      },
      error: () => {}
    });
  }

  supprimer(id: number) {
    if (confirm('Confirmer ?')) {
      this.http.delete(`http://localhost:8080/api/alertes/${id}`,
        { headers: this.getHeaders() }).subscribe({
        next: () => {
          this.alertes = this.alertes.filter(a => a.id !== id);
          this.message = 'Supprimé !';
          this.cdr.detectChanges();
          setTimeout(() => { this.message = ''; this.cdr.detectChanges(); }, 3000);
        },
        error: (err) => this.erreur = 'Erreur: ' + err.status
      });
    }
  }

  getIcone(type: string): string {
    if (type === 'STOCK_BAS') return 'bi-box text-warning';
    if (type === 'LOT_NON_CONFORME') return 'bi-x-circle text-danger';
    if (type === 'MACHINE_EN_PANNE') return 'bi-gear text-danger';
    return 'bi-bell text-info';
  }
}