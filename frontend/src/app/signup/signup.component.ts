import { Component } from '@angular/core';
import { AuthService } from '../services/auth.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-signup',
  imports: [FormsModule, CommonModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css',
})
export class SignupComponent {
  signupData = {
    name: '',
    email: '',
    password: '',
    role: 'customer',
  };

  message = '';

  constructor(private authService: AuthService, private router: Router) {}

  onSignup() {
    // Basic validation
    if (
      !this.signupData.name ||
      !this.signupData.email ||
      !this.signupData.password ||
      !this.signupData.role
    ) {
      this.message = 'Please fill all the fields';
      return;
    }

    this.authService.register(this.signupData).subscribe({
      next: (response: any) => {
        this.message = response.message || 'Registration successful';

        if (response.token) {
          localStorage.setItem('token', response.token);
          if (response.newUser && response.newUser.role) {
            localStorage.setItem('role', response.newUser.role);
            // Redirect per role
            switch (response.newUser.role) {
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
                this.router.navigate(['/login']);
            }
          }
        }
      },
      error: (error) => {
        this.message = error?.error?.message || 'Registration failed';
      },
    });
  }
}
