import { Component, OnDestroy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Subject, takeUntil } from 'rxjs';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login implements OnDestroy {
  username: string = '';
  password: string = '';
  loggingIn: boolean = false;

  private destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  constructor(private authService: AuthService, private router: Router) {}
  public onFormSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.loggingIn = true;

    // auth-code-goes-here
    this.authService.login(this.username, this.password).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.router.navigate(['/products']);
      },
      error: () => {this.loggingIn = false; },
      complete: () => {this.loggingIn = false; }
    });
  }
}
