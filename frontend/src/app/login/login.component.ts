import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css',
})
export class LoginComponent {
  loginData = {
    email: '',
    password: '',
  };

  message = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    if (!this.loginData.email || !this.loginData.password) {
      this.message = 'Please enter both email and password';
      return;
    }
    this.authService.login(this.loginData).subscribe({
      next: (response: any) => {
        this.message = response.message;
        if (response.token) {
          localStorage.setItem('token', response.token);
          if (response.user && response.user.role) {
            localStorage.setItem('role', response.user.role);
            // Role-based navigation
            switch (response.user.role) {
              case 'admin':
                this.router.navigate(['/admin']);
                break;
              case 'agent':
                this.router.navigate(['/agent']);
                break;
              case 'customer':
                this.router.navigate(['/customer']);
                break;
              default:
                this.router.navigate(['/login']); // fallback
            }
          }
        }
      },
      error: (error) => {
        this.message = error?.error?.message || 'Login failed';
      },
    });
  }
}
