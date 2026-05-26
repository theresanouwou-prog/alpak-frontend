import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { SidebarComponent } from '../shared/sidebar/sidebar';
import { NavbarComponent } from '../shared/navbar/navbar';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, SidebarComponent, NavbarComponent],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class DashboardComponent implements OnInit {

  stats = {
    lots: 0,
    machines: 0,
    alertes: 0,
    fournisseurs: 0
  };

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.chargerStats();
  }

  chargerStats() {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    this.http.get<any[]>('http://localhost:8080/api/lots-production',
      { headers }).subscribe({
      next: (data) => this.stats.lots = data.length,
      error: () => {}
    });
    this.http.get<any[]>('http://localhost:8080/api/machines',
      { headers }).subscribe({
      next: (data) => this.stats.machines = data.length,
      error: () => {}
    });
    this.http.get<any[]>('http://localhost:8080/api/alertes/non-lues',
      { headers }).subscribe({
      next: (data) => this.stats.alertes = data.length,
      error: () => {}
    });
    this.http.get<any[]>('http://localhost:8080/api/fournisseurs',
      { headers }).subscribe({
      next: (data) => this.stats.fournisseurs = data.length,
      error: () => {}
    });
  }
}