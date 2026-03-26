import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { LoginRequest, LoginResponse } from '../interfaces/auth.interface';
import { Observable } from 'rxjs';
import { BaseResponseApi } from '../../shared/interfaces/base-response-api.interface';
import { environment } from '../../../environments/environment.development';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private apiUrl = `${environment.apiUrl}/Users`;
  private tokenKey = 'token';

  private http = inject(HttpClient);

  login(data: LoginRequest): Observable<BaseResponseApi<LoginResponse>> {
    return this.http.post<BaseResponseApi<LoginResponse>>(`${this.apiUrl}/GetUserByEmailAndPassword`, data);
  }

  saveToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
  }

  isAuthenticated(): boolean {
    return !!localStorage.getItem(this.tokenKey);
  }

  logout() {
    localStorage.removeItem(this.tokenKey);
  }

  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
}
