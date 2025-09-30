import { Component } from '@angular/core';
import { AdminService, Policy } from '../../services/admin.service';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

interface Agent {
  _id?: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
}
interface CreateAgentInput {
  name: string;
  email: string;
  password: string;
}
@Component({
  selector: 'app-admin-dashboard',
  imports: [FormsModule, CommonModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrl: './admin-dashboard.component.css',
})

export class AdminDashboardComponent {
  policies: Policy[] = [];
  newPolicy: Policy = {
    code: '',
    title: '',
    description: '',
    premium: 0,
    termMonths: 0,
    minSumInsured: 0,
  };
  selectedPolicy: Policy | null = null;

  agents: Agent[] = [];
  newAgent: CreateAgentInput = { name: '', email: '', password: '' };
  
  constructor(private adminService: AdminService) {}

  ngOnInit() {
    this.loadPolicies();
    this.loadAgents();
  }

  loadPolicies() {
    this.adminService.getAllPolicies().subscribe((res: any) => {
      this.policies = res.policies;
    });
  }

  addPolicy() {
    this.adminService.addPolicy(this.newPolicy).subscribe(() => {
      this.loadPolicies();
      this.newPolicy = {
        code: '',
        title: '',
        description: '',
        premium: 0,
        termMonths: 0,
        minSumInsured: 0,
      };
    });
  }

  selectPolicy(policy: Policy) {
    this.selectedPolicy = { ...policy }; // clone
  }

  updatePolicy() {
    if (this.selectedPolicy && this.selectedPolicy._id) {
      this.adminService
        .updatePolicy(this.selectedPolicy._id, this.selectedPolicy)
        .subscribe(() => {
          this.loadPolicies();
          this.selectedPolicy = null;
        });
    } else {
      console.error('Policy ID is missing!');
    }
  }

  cancelUpdate() {
    this.selectedPolicy = null;
  }

  deletePolicy(policyId: string | undefined) {
    if (!policyId) {
      console.error('Policy ID is missing!');
      return;
    }
    this.adminService.deletePolicy(policyId).subscribe(() => {
      this.loadPolicies();
    });
  }

  loadAgents() {
    this.adminService.getAllAgents().subscribe((res: any) => {
      this.agents = res.agents;
    });
  }

  addAgent() {
    if (!this.newAgent.name || !this.newAgent.email || !this.newAgent.password) return;

    this.adminService.createAgent(this.newAgent).subscribe((res: any) => {
      this.loadAgents();
      this.newAgent = { name: '', email: '', password: '' };
    });
  }


}
