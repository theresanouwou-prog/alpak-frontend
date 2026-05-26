import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.html',
  styleUrls: ['./register.css']
})
export class RegisterComponent {

  registerForm = {
    nom: '',
    prenom: '',
    login: '',
    motDePasse: '',
    confirmerMotDePasse: '',
    role: 'OPERATEUR'
  };

  erreur = '';
  succes = '';
  chargement = false;

  roles = [
    'MAGASINIER', 'OPERATEUR', 'CONTROLEUR',
    'LOGISTICIEN', 'MAINTENANCE', 'ADMIN_HSE'
  ];

  private http = inject(HttpClient);
  private router = inject(Router);

  onRegister() {
    if (!this.registerForm.nom || !this.registerForm.prenom ||
        !this.registerForm.login || !this.registerForm.motDePasse) {
      this.erreur = 'Veuillez remplir tous les champs obligatoires';
      return;
    }
    if (this.registerForm.motDePasse !== this.registerForm.confirmerMotDePasse) {
      this.erreur = 'Les mots de passe ne correspondent pas';
      return;
    }
    if (this.registerForm.motDePasse.length < 6) {
      this.erreur = 'Le mot de passe doit contenir au moins 6 caractères';
      return;
    }
    this.chargement = true;
    this.erreur = '';
    const data = {
      nom: this.registerForm.nom,
      prenom: this.registerForm.prenom,
      login: this.registerForm.login,
      motDePasse: this.registerForm.motDePasse,
      role: this.registerForm.role
    };
    this.http.post<any>('http://localhost:8080/api/auth/register', data)
      .subscribe({
        next: () => {
          this.succes = 'Compte créé ! Redirection...';
          setTimeout(() => this.router.navigate(['/login']), 2000);
        },
        error: (err: any) => {
          this.erreur = err.error?.erreur || 'Ce login existe déjà';
          this.chargement = false;
        }
      });
  }
}