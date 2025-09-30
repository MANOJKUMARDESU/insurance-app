import { Component } from '@angular/core';
import { CustomerService } from '../../services/customer.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-mypolicies',
  imports: [FormsModule, CommonModule],
  templateUrl: './mypolicies.component.html',
  styleUrl: './mypolicies.component.css',
})
export class MypoliciesComponent {
  policies: any[] = [];
  constructor(
    private customerService: CustomerService,
    private router: Router
  ) {}

  ngOnInit() {
    this.loadMyPolicies();
  }

  loadMyPolicies() {
    this.customerService.getMyPolicies().subscribe({
      next: (res) => {
        this.policies = res.policies;
      },
      error: (err) => {
        console.error('Error fetching policies', err);
      },
    });
  }

  message = '';

  cancelPolicy(policyId: string) {
    this.customerService.cancelPolicy(policyId).subscribe({
      next: () => {
        this.message = 'Policy cancelled successfully';
        this.loadMyPolicies();
      },
      error: (err) => {
        this.message =
          'Failed to cancel policy: ' + (err.error?.message || err.message);
      },
    });
  }

  payPolicy(policyId: string) {
    // Dummy handler for now
    this.message = 'Payment option coming soon for policy ' + policyId;
  }

  // Dummy claim button, can be implemented later
  claimPolicy(policyId: string) {
    this.message = 'claim option coming soon ... ' + policyId;
  }

  goBack() {
    this.router.navigate(['/customer']);
  }

  selectedPolicyForPayment: any = null;
  paymentData = {
    amount: 0,
    method: 'NET BANKING',
    reference: '',
  };

  openPaymentForm(policy: any) {
    this.selectedPolicyForPayment = policy;
    this.paymentData = {
      amount: policy.premiumPaid,
      method: 'NET BANKING',
      reference: '',
    };
  }

  closePaymentForm() {
    this.selectedPolicyForPayment = null;
  }

  submitPayment() {
    if (!this.selectedPolicyForPayment) return;

    const payload = {
      policyId: this.selectedPolicyForPayment._id,
      amount: this.paymentData.amount,
      method: this.paymentData.method,
      reference: this.paymentData.reference,
    };

    this.customerService.recordPayment(payload).subscribe({
      next: (res) => {
        this.message = res.message || 'Payment Successful';
        this.closePaymentForm();
        this.loadMyPolicies();
      },
      error: (err) =>
        alert('Payment failed: ' + (err.error?.message || err.message)),
    });
  }
  // Add claim form properties
  selectedPolicyForClaim: any = null;
  claimData = {
    incidentDate: '',
    description: '',
    amount: 0,
  };

  // Open claim form modal
  openClaimForm(policy: any) {
    this.selectedPolicyForClaim = policy;
    this.claimData = {
      incidentDate: '',
      description: '',
      amount: policy.premiumPaid || 0,
    };
  }

  // Close claim form modal
  closeClaimForm() {
    this.selectedPolicyForClaim = null;
  }

  // Submit claim request
  submitClaim() {
    if (!this.selectedPolicyForClaim) return;

    const payload = {
      policyId: this.selectedPolicyForClaim._id,
      incidentDate: this.claimData.incidentDate,
      description: this.claimData.description,
      amount: this.claimData.amount,
    };

    this.customerService.submitClaim(payload).subscribe({
      next: (res) => {
        this.message = res.message || 'Claim submitted successfully';
        this.closeClaimForm();
        this.loadMyPolicies();
      },
      error: (err) => {
        this.message =
          'Claim submission failed: ' + (err.error?.message || err.message);
      },
    });
  }
}
