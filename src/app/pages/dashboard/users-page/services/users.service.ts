import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment.development';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { BaseResponseApi } from '../../../../shared/interfaces/base-response-api.interface';
import { CreateUserRequest, UpdateUserRequest, User, UserResponse } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root',
})
export class UsersService {

  private apiUrl = `${environment.apiUrl}/Users`;
  private tokenKey = 'token';

  private http = inject(HttpClient);

  getUsers(): Observable<BaseResponseApi<User[]>> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem(this.tokenKey)}`
    });
    return this.http.get<BaseResponseApi<User[]>>(`${this.apiUrl}/GetUsers`, { headers });
  }

  getUserById(userId: number): Observable<BaseResponseApi<User>> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem(this.tokenKey)}`
    });

    return this.http.get<BaseResponseApi<User>>(`${this.apiUrl}/GetUserById?userId=${userId}`, { headers });
  }

  createUser(data: CreateUserRequest): Observable<BaseResponseApi<UserResponse>> {
    return this.http.post<BaseResponseApi<UserResponse>>(`${this.apiUrl}/CreateUser`, data);
  }

  updateUser(data: UpdateUserRequest): Observable<BaseResponseApi<UserResponse>> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem(this.tokenKey)}`
    });
    return this.http.put<BaseResponseApi<UserResponse>>(`${this.apiUrl}/UpdateUser`, data, { headers });
  }

  deleteUser(userId: number): Observable<BaseResponseApi<boolean>> {
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${localStorage.getItem(this.tokenKey)}`
    });
    return this.http.delete<BaseResponseApi<boolean>>(`${this.apiUrl}/DeleteUser/${userId}`, { headers });
  }


}
