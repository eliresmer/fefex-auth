import { Component, OnDestroy } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Observable, Subject, takeUntil } from 'rxjs';
import { AuthService } from '../../services/auth-service';
import { LoginResponse } from '../../models/auth';
@Component({
  selector: 'app-signup',
  standalone: false,
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup implements OnDestroy {
  username: string = '';
  password: string = '';
  signingUp: boolean = false;
  successMessage: string = '';

  private destroy$ = new Subject<void>();

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
  constructor(private authService: AuthService) { }
  public onFormSubmit(form: NgForm) {
    if (form.invalid) {
      return;
    }

    this.signingUp = true;
    this.successMessage = '';

    // signup-code-goes-here
    this.authService.signup(this.username, this.password).pipe(takeUntil(this.destroy$)).subscribe({
      next: () => {
        this.successMessage = `Account created for ${this.username}.`;
        form.resetForm();
      },
      error: () => {this.signingUp = false; },
      complete: () => {this.signingUp = false; }
    });
  }
}
