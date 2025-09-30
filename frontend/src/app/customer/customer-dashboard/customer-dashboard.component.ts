import { Component } from '@angular/core';
import { PolicyProduct } from '../../models/policyproduct';
import { CustomerService } from '../../services/customer.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
interface Policy {
  _id: string;
  code: string;
  title: string;
  description: string;
  premium: number;
  termMonths: number;
  minSumInsured: number;
  createdAt: string;
}
interface Agent {
  _id: string;
  name: string;
}
@Component({
  selector: 'app-customer-dashboard',
  imports: [FormsModule , CommonModule],
  templateUrl: './customer-dashboard.component.html',
  styleUrl: './customer-dashboard.component.css',
})
export class CustomerDashboardComponent {
  policies: Policy[] = [];
  selectedPolicy?: Policy;
  agents: Agent[] = [];

  purchaseData = {
    startDate: '',
    premiumPaid: 0,
    nominee: {
      name: '',
      relation: ''
    },
    assignedAgentId: ''
  };

  constructor(private customerService: CustomerService) {}
  ngOnInit() {
    this.loadAllPolicies();
    this.loadAgents();
  }

  loadAllPolicies() {
    this.customerService.getAllPolicies().subscribe((res: any) => {
      this.policies = res.policies;
    });
  }

  loadAgents() {
    this.customerService.getAgents().subscribe((res: any) => {
      this.agents = res.agents;
    });
  }

   viewPolicyDetails(policyId: string) {
    this.customerService.getPolicyDetails(policyId).subscribe((res: any) => {
      this.selectedPolicy = res.policy;
      this.resetPurchaseData();
    });
  }

  resetPurchaseData() {
    this.purchaseData = {
      startDate: '',
      premiumPaid: 0,
      nominee: { name: '', relation: '' },
      assignedAgentId: ''
    };
  }

  purchasePolicy() {
    if (!this.selectedPolicy) return;

    this.customerService.purchasePolicy(this.selectedPolicy._id, this.purchaseData).subscribe({
      next: (res: any) => {
        alert(res.message || 'Policy purchased successfully');
        this.selectedPolicy = undefined;
      },
      error: (err) => alert('Purchase failed: ' + (err?.error?.message || err.message))
    });
  }

}
