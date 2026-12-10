import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, BehaviorSubject, tap } from 'rxjs';
import { LoginResponse, AuthState } from '../models/auth';
import { Router } from '@angular/router';
import { ErrorService } from './error-service';
const TOKEN_KEY = 'token';
const USERNAME_KEY = 'username';
const EXPIRES_KEY = 'expiresAt';

@Injectable({
  providedIn: 'root',
})
export class AuthService {

  private readonly API_URL: string = 'http://localhost:4300/api/auth';

  private token: string | null = null;
  private logoutTimer?: ReturnType<typeof setTimeout>;

  private authState = new BehaviorSubject<AuthState>({
    isAuthenticated: false, username: ''
  });
  constructor(private http: HttpClient, private router: Router, private errorService: ErrorService) { }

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
    return this.http.post<LoginResponse>(apiMethod, { username, password }).pipe(tap(
      response => {
        this.startSession(response);
      }
    ));
  }
  public logout(): void {
    this.endSession();
    this.router.navigate(['/login']);
  }

  public autoAuthUser(): void {
    const token = localStorage.getItem(TOKEN_KEY);
    const username = localStorage.getItem(USERNAME_KEY);
    const expiresAt = Number(localStorage.getItem(EXPIRES_KEY));

    if (!token || !username || !expiresAt) {
      return;
    }
    const msLeft = expiresAt - Date.now();

    if (msLeft <= 0) {
      this.endSession();
      return;
    }
    this.token = token;
    this.authState.next({isAuthenticated: true, username});
    this.startLogoutTimer(msLeft);
  }

  private startSession(response: LoginResponse): void {
    const msLeft = response.expiresIn * 1000;
    this.token = response.token;
    this.authState.next({ isAuthenticated: true, username: response.username });
    localStorage.setItem(TOKEN_KEY, response.token);
    localStorage.setItem(USERNAME_KEY, response.username);
    localStorage.setItem(EXPIRES_KEY, String(Date.now() + msLeft));
    this.startLogoutTimer(msLeft);
  }
  private startLogoutTimer(ms: number): void {
    clearTimeout(this.logoutTimer);
    this.logoutTimer = setTimeout(() => {
      this.errorService.issueErrorAlert(['Your session has expired']);
      this.logout();
    }, ms);
  }
  private endSession(): void {
    this.token = null;
    clearTimeout(this.logoutTimer);
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USERNAME_KEY);
    localStorage.removeItem(EXPIRES_KEY);
  }
}
