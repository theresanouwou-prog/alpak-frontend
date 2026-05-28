import { Injectable } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({ providedIn: 'root' })
export class AuthService {

  constructor(private router: Router) {}

  getRole(): string {
    return localStorage.getItem('role') || '';
  }

  getLogin(): string {
    return localStorage.getItem('login') || '';
  }

  isAdmin(): boolean {
    return this.getRole() === 'ADMIN_HSE';
  }

  isOperateur(): boolean {
    return this.getRole() === 'OPERATEUR';
  }

  isControleur(): boolean {
    return this.getRole() === 'CONTROLEUR';
  }

  isMagasinier(): boolean {
    return this.getRole() === 'MAGASINIER';
  }

  isLogisticien(): boolean {
    return this.getRole() === 'LOGISTICIEN';
  }

  isMaintenance(): boolean {
    return this.getRole() === 'MAINTENANCE';
  }

  peutGererUtilisateurs(): boolean {
    return this.isAdmin();
  }

  peutGererProduction(): boolean {
    return this.isAdmin() || this.isOperateur();
  }

  peutGererQualite(): boolean {
    return this.isAdmin() || this.isControleur();
  }

  peutGererStock(): boolean {
    return this.isAdmin() || this.isMagasinier();
  }

  peutGererMaintenance(): boolean {
    return this.isAdmin() || this.isMaintenance();
  }

  peutGererLogistique(): boolean {
    return this.isAdmin() || this.isLogisticien();
  }

  deconnexion() {
    localStorage.clear();
    this.router.navigate(['/login']);
  }
}