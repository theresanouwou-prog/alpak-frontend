import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  private baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token') || '';
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    });
  }

  login(login: string, motDePasse: string): Observable<any> {
    return this.http.post(`${this.baseUrl}/auth/login`,
      { login, motDePasse });
  }

  getFournisseurs(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/fournisseurs`,
      { headers: this.getHeaders() });
  }
  createFournisseur(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/fournisseurs`, data,
      { headers: this.getHeaders() });
  }
  updateFournisseur(code: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/fournisseurs/${code}`, data,
      { headers: this.getHeaders() });
  }
  deleteFournisseur(code: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/fournisseurs/${code}`,
      { headers: this.getHeaders() });
  }

  getMatieres(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/matieres-premieres`,
      { headers: this.getHeaders() });
  }
  createMatiere(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/matieres-premieres`, data,
      { headers: this.getHeaders() });
  }
  updateMatiere(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/matieres-premieres/${id}`, data,
      { headers: this.getHeaders() });
  }
  deleteMatiere(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/matieres-premieres/${id}`,
      { headers: this.getHeaders() });
  }

  getMachines(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/machines`,
      { headers: this.getHeaders() });
  }
  createMachine(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/machines`, data,
      { headers: this.getHeaders() });
  }
  updateMachine(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/machines/${id}`, data,
      { headers: this.getHeaders() });
  }
  deleteMachine(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/machines/${id}`,
      { headers: this.getHeaders() });
  }

  getLots(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/lots-production`,
      { headers: this.getHeaders() });
  }
  createLot(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/lots-production`, data,
      { headers: this.getHeaders() });
  }
  updateLot(code: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/lots-production/${code}`, data,
      { headers: this.getHeaders() });
  }
  deleteLot(code: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/lots-production/${code}`,
      { headers: this.getHeaders() });
  }
  getQrCode(code: string): Observable<string> {
    return this.http.get(`${this.baseUrl}/lots-production/${code}/qrcode`,
      { headers: this.getHeaders(), responseType: 'text' });
  }

  getControles(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/controles-qualite`,
      { headers: this.getHeaders() });
  }
  createControle(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/controles-qualite`, data,
      { headers: this.getHeaders() });
  }
  updateControle(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/controles-qualite/${id}`, data,
      { headers: this.getHeaders() });
  }
  deleteControle(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/controles-qualite/${id}`,
      { headers: this.getHeaders() });
  }

  getInterventions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/interventions`,
      { headers: this.getHeaders() });
  }
  createIntervention(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/interventions`, data,
      { headers: this.getHeaders() });
  }
  updateIntervention(id: number, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/interventions/${id}`, data,
      { headers: this.getHeaders() });
  }
  deleteIntervention(id: number): Observable<any> {
    return this.http.delete(`${this.baseUrl}/interventions/${id}`,
      { headers: this.getHeaders() });
  }

  getClients(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/clients`,
      { headers: this.getHeaders() });
  }
  createClient(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/clients`, data,
      { headers: this.getHeaders() });
  }
  updateClient(code: string, data: any): Observable<any> {
    return this.http.put(`${this.baseUrl}/clients/${code}`, data,
      { headers: this.getHeaders() });
  }
  deleteClient(code: string): Observable<any> {
    return this.http.delete(`${this.baseUrl}/clients/${code}`,
      { headers: this.getHeaders() });
  }

  getExpeditions(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/expeditions`,
      { headers: this.getHeaders() });
  }
  createExpedition(data: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/expeditions`, data,
      { headers: this.getHeaders() });
  }

  getAlertes(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/alertes`,
      { headers: this.getHeaders() });
  }
  getAlertesNonLues(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseUrl}/alertes/non-lues`,
      { headers: this.getHeaders() });
  }
  marquerAlerteLue(id: number): Observable<any> {
    return this.http.put(`${this.baseUrl}/alertes/${id}/lue`, {},
      { headers: this.getHeaders() });
  }
}