import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '@core/services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  template: `
    <div class="auth-page">
      <div class="auth-card fade-in">
        <div class="auth-header">
          <div class="logo">HTA</div>
          <h1>Create Account</h1>
          <p>Join our community and start learning English</p>
        </div>

        <form [formGroup]="registerForm" (ngSubmit)="onSubmit()">
          <div class="form-group">
            <label>Full Name</label>
            <input 
              type="text" 
              class="form-control" 
              formControlName="name"
              placeholder="John Doe"
            >
          </div>

          <div class="form-group">
            <label>Email Address</label>
            <input 
              type="email" 
              class="form-control" 
              formControlName="email"
              placeholder="name@example.com"
            >
          </div>

          <div class="form-group">
            <label>Password</label>
            <input 
              type="password" 
              class="form-control" 
              formControlName="password"
              placeholder="••••••••"
            >
          </div>

          <div class="error-msg" *ngIf="error">{{ error }}</div>

          <button type="submit" class="btn btn-primary btn-full btn-lg" [disabled]="registerForm.invalid || loading">
            <span *ngIf="!loading">Create Account</span>
            <span *ngIf="loading">Processing...</span>
          </button>
        </form>

        <div class="auth-footer">
          Already have an account? <a routerLink="/login">Sign in</a>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .auth-page {
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      background: var(--bg);
      background-image: 
        radial-gradient(circle at 100% 0%, rgba(99,102,241,0.1) 0%, transparent 50%),
        radial-gradient(circle at 0% 100%, rgba(6,182,212,0.1) 0%, transparent 50%);
      padding: 20px;
    }

    .auth-card {
      background: var(--bg-card);
      border: 1px solid var(--border-light);
      border-radius: var(--radius-xl);
      width: 100%;
      max-width: 440px;
      padding: 48px;
    }

    .auth-header {
      text-align: center;
      margin-bottom: 40px;
      .logo {
        width: 54px;
        height: 54px;
        background: linear-gradient(135deg, var(--primary), var(--cyan));
        border-radius: 14px;
        color: white;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        margin: 0 auto 24px;
        font-size: 1.25rem;
      }
      h1 { font-size: 1.75rem; margin-bottom: 8px; }
      p { color: var(--text-muted); }
    }

    form {
      display: flex;
      flex-direction: column;
      gap: 20px;
    }

    .auth-footer {
      margin-top: 40px;
      text-align: center;
      color: var(--text-muted);
      font-size: 0.9rem;
    }

    .error-msg {
      color: var(--error);
      background: rgba(239,68,68,0.1);
      padding: 12px;
      border-radius: var(--radius);
      font-size: 0.85rem;
      text-align: center;
    }
  `]
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  registerForm = this.fb.group({
    name: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  loading = false;
  error = '';

  onSubmit() {
    if (this.registerForm.valid) {
      this.loading = true;
      this.error = '';
      const { name, email, password } = this.registerForm.value;
      this.authService.register(name!, email!, password!).subscribe({
        next: () => this.router.navigate(['/dashboard']),
        error: (err) => {
          this.error = err.error?.message || 'Registration failed';
          this.loading = false;
        }
      });
    }
  }
}
