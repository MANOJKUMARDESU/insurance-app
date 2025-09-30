import { Component } from '@angular/core';
import { AgentService } from '../../services/agent.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-agent-dashboard',
  imports: [FormsModule , CommonModule],
  templateUrl: './agent-dashboard.component.html',
  styleUrl: './agent-dashboard.component.css'
})
export class AgentDashboardComponent {
  customers: any[] = [];
  selectedCustomer: any = null;
  policies: any[] = [];
  loadingCustomers = false;
  loadingPolicies = false;
  message = '';

  constructor(private agentService: AgentService) {}

  ngOnInit() {
    this.fetchCustomers();
  }
   fetchCustomers() {
    this.loadingCustomers = true;
    this.agentService.getCustomers().subscribe({
      next: (res) => {
        this.customers = res.customers;
        this.loadingCustomers = false;
      },
      error: (err) => {
        this.message = 'Failed to load customers';
        this.loadingCustomers = false;
      }
    });
  }

  selectCustomer(customer: any) {
    this.selectedCustomer = customer;
    this.policies = [];
    this.message = '';
    if (customer && customer._id) {
      this.fetchPolicies(customer._id);
    }
  }

  fetchPolicies(customerId: string) {
    this.loadingPolicies = true;
    this.agentService.getCustomerPolicies(customerId).subscribe({
      next: res => {
        this.policies = res.policies;
        this.loadingPolicies = false;
      },
      error: err => {
        this.message = 'Failed to load policies';
        this.loadingPolicies = false;
      }
    });
  }


}
 