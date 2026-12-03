import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { LoginResponse } from '../models/auth';
import { tap } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly API_URL: string = 'http://localhost:4300/api/auth';

  private token: string | null = null;

  constructor(private http: HttpClient) { }
  public getToken(): string | null {
    return this.token;
  }
  public signup(username: string, password: string): Observable<{ message: string }> {
    const apiMethod = `${this.API_URL}/signup`;
    return this.http.post<{ message: string }>(apiMethod, { username, password });
  }

  // login-code-goes-here

  public login(username: string, password: string): Observable<LoginResponse> {
    const apiMethod = `${this.API_URL}/login`;
    return this.http.post<LoginResponse>(apiMethod, {username, password}).pipe(tap(
      response => {
        this.token = response.token;
      }
    ));
  }
}
