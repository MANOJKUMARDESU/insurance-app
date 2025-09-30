import { Component } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-payments',
  imports: [FormsModule, CommonModule],
  templateUrl: './payments.component.html',
  styleUrl: './payments.component.css',
})
export class PaymentsComponent {
  payments: any[] = [];

  constructor(private customerService: CustomerService, private router: Router) {}

  ngOnInit(): void {
    this.loadPayments();
  }

  loadPayments() {
    this.customerService.getUserPayments().subscribe({
      next: (res) => {
        this.payments = res.payments;
        console.log('Payments loaded:', this.payments);
      },
      error: (err) => console.error('Failed loading payments', err),
    });
  }

  goBack() {
    this.router.navigate(['/customer']);
  }

}
