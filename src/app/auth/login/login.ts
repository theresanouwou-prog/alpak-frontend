import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  loginForm = { login: '', motDePasse: '' };
  erreur = '';
  chargement = false;

  private http = inject(HttpClient);
  private router = inject(Router);

  onLogin() {
    this.chargement = true;
    this.erreur = '';
    this.http.post<any>('http://localhost:8080/api/auth/login', this.loginForm)
      .subscribe({
        next: (response: any) => {
          localStorage.setItem('token', response.token);
          localStorage.setItem('role', response.role || '');
          localStorage.setItem('login', this.loginForm.login);
          this.router.navigate(['/dashboard']);
        },
        error: () => {
          this.erreur = 'Login ou mot de passe incorrect';
          this.chargement = false;
        }
      });
  }
}