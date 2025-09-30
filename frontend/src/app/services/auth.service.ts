import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = 'http://localhost:5000/api/v1';

  constructor(public http: HttpClient) { }

  register(userData: any) {
    // Backend expects /register
    return this.http.post(`${this.apiUrl}/register`, userData);
  }

  login(credentials: any) {
    // Backend expects /login
    return this.http.post(`${this.apiUrl}/login`, credentials);
  }
}