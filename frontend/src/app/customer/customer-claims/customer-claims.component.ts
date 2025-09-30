import { Component } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-claims',
  imports: [FormsModule, CommonModule],
  templateUrl: './customer-claims.component.html',
  styleUrl: './customer-claims.component.css',
})
export class CustomerClaimsComponent {
  claims: any[] = [];

  constructor(private customerService: CustomerService , private router: Router) {}

  ngOnInit(): void {
    this.loadClaims();
  }

  loadClaims() {
    this.customerService.getClaimsList().subscribe({
      next: (res) => {
        this.claims = res.claims;
        console.log('Claims loaded:', this.claims);
      },
      error: (err) => console.error('Failed to load claims', err),
    });
  }
  goBack() {
    this.router.navigate(['/customer']);
  }
}
