import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { LoginResponse, AuthState } from '../models/auth';
import { Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly API_URL: string = 'http://localhost:4300/api/auth';

  private token: string | null = null;

  private authState = new BehaviorSubject<AuthState>({
    isAuthenticated: false, username: ''
  });
  constructor(private http: HttpClient, private router: Router) { }

  public getAuthStateListener(): Observable<AuthState> {
    return this.authState.asObservable();
  }
  public getToken(): string | null {
    return this.token;
  }

  public isAuthenticated(): boolean {
    return this.token !== null;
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
        this.authState.next({isAuthenticated: true, username: response.username})
      }
    ));
  }
  public logout(): void {
    this.token = null;
    this.authState.next({isAuthenticated: false, username: ''});
    this.router.navigate(['/login']);
  }
}
