import { Component } from '@angular/core';
import { AgentService } from '../../services/agent.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-agentcustomerclaims',
  imports: [CommonModule , FormsModule],
  templateUrl: './agentcustomerclaims.component.html',
  styleUrl: './agentcustomerclaims.component.css'
})
export class AgentcustomerclaimsComponent {
  claims: any[] = [];
  loading = false;
  message = '';
  updatingClaimId: string | null = null;
  decisionNotesMap: { [claimId: string]: string } = {};

  constructor(private agentService: AgentService) {}

  ngOnInit() {
    this.loadClaims();
  }

  loadClaims() {
    this.loading = true;
    this.agentService.getClaimsList().subscribe({
      next: (res) => {
        this.claims = res.claims;
        this.loading = false;
      },
      error: (err) => {
        this.message = 'Failed to load claims list.';
        this.loading = false;
      }
    });
  }

  approveClaim(claimId: string) {
  const notes = this.decisionNotesMap[claimId] || '';
  this.updatingClaimId = claimId;

  const updateData = {
    status: 'APPROVED',
    notes: notes
  };

  this.agentService.approveClaim(claimId, updateData).subscribe({
    next: (res) => {
      // Show alert for successful approval
      window.alert('Claim approved successfully!');

      this.message = res.message || 'Claim approved successfully';
      this.updatingClaimId = null;
      this.decisionNotesMap[claimId] = '';
      this.loadClaims();
    },
    error: (err) => {
      this.message = 'Failed to approve claim';
      this.updatingClaimId = null;
    }
  });
}



  

}
