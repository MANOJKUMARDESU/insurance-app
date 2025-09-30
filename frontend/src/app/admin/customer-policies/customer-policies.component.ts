import { Component } from '@angular/core';
import { AdminService } from '../../services/admin.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-customer-policies',
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './customer-policies.component.html',
  styleUrl: './customer-policies.component.css',
})
export class CustomerPoliciesComponent {
  policies: any[] = [];
  agents: any[] = [];
  message: string = '';
  selectedAgentIdMap: { [policyId: string]: string } = {};
  constructor(private adminService: AdminService , private router: Router) {}

  ngOnInit(): void {
    this.loadPolicies();
    this.loadAgents();
  }

  loadPolicies() {
    this.adminService.getAllPurchasedPolicies().subscribe({
      next: (res) => {
        console.log('API Response for policies:', res);
        this.policies = res.policies;
        console.log('Assigned policies:', this.policies);
      },
      error: (err) => {
        console.error('API error fetching policies:', err);
      },
    });
  }

  loadAgents() {
    this.adminService.getAllAgents().subscribe({
      next: (res: any) => {
        this.agents = res.agents;
        console.log('Agents loaded', this.agents);
      },
      error: (err) => {
        console.error('Failed to load agents', err);
      },
    });
  }

  assignAgent(policy: any) {
    const selectedAgentId = this.selectedAgentIdMap[policy._id];
    if (!selectedAgentId) {
      alert('Please select an agent before assigning.');
      return;
    }
    this.adminService
      .assignAgentToPolicy(policy._id, selectedAgentId)
      .subscribe({
        next: (res) => {
          alert(res.message || 'Agent assigned successfully');
          this.loadPolicies(); 
        },
        error: (err) => {
          this.message =  'Failed to assign agent: ' + (err.error?.message || err.message)

        },
      });
  }
  goBack() {
    this.router.navigate(['/admin']);
  }
}
