import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class DataService {

  private base = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  private headers(): HttpHeaders {
    return new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${localStorage.getItem('token') || ''}`
    });
  }

  // GET
  get<T>(endpoint: string): Observable<T> {
    return this.http.get<T>(`${this.base}/${endpoint}`,
      { headers: this.headers() });
  }

  // POST
  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(`${this.base}/${endpoint}`,
      data, { headers: this.headers() });
  }

  // PUT
  put<T>(endpoint: string, data: any): Observable<T> {
    return this.http.put<T>(`${this.base}/${endpoint}`,
      data, { headers: this.headers() });
  }

  // DELETE
  delete(endpoint: string): Observable<any> {
    return this.http.delete(`${this.base}/${endpoint}`,
      { headers: this.headers() });
  }
}