import { Component } from '@angular/core';
import { AgentService } from '../../services/agent.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
// import { Claim } from '../../models/claim';
export interface Claim {
  // ... other fields ...
  userId: string | { _id: string; name: string; email: string; /* other fields */ };
  userPolicyId: string | { _id: string; policyProductId: string; /* other fields */ };
}

@Component({
  selector: 'app-allcustomerclaims',
  imports: [CommonModule, FormsModule],
  templateUrl: './allcustomerclaims.component.html',
  styleUrl: './allcustomerclaims.component.css'
})
export class AllcustomerclaimsComponent {

  claims: Claim[] = [];
  constructor(private agentService: AgentService) {}
  ngOnInit() {
    this.getAllCustomerClaims();
  }
  getAllCustomerClaims() {
    // Logic to fetch and display all customer claims

    this.agentService.getAllCustomerClaims().subscribe(claims => {
      this.claims = claims.claims;
      console.log(this.claims);

    }
    );
  } 
  
}
