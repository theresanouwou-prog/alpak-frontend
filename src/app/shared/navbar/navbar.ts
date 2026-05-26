import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css']
})
export class NavbarComponent implements OnInit {

  alertesNonLues = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.chargerAlertes();
  }

  chargerAlertes() {
    const token = localStorage.getItem('token') || '';
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    this.http.get<any[]>('http://localhost:8080/api/alertes/non-lues',
      { headers }).subscribe({
      next: (data) => this.alertesNonLues = data.length,
      error: () => this.alertesNonLues = 0
    });
  }
}