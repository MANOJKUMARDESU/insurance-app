import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Policy {
  _id?: string;
  code: string;
  title: string;
  description: string;
  premium: number;
  termMonths: number;
  minSumInsured: number;
}
@Injectable({
  providedIn: 'root',
})
export class AdminService {
  private apiUrl = 'http://localhost:5000/api/v1/admin';
  constructor(private http: HttpClient) {}

  addPolicy(policyData: Policy): Observable<any> {
    return this.http.post(`${this.apiUrl}/policy`, policyData);
  }
  updatePolicy(policyId: string, updateData: Partial<Policy>): Observable<any> {
    return this.http.patch(`${this.apiUrl}/policy/${policyId}`, updateData);
  }

  // Delete policy by id
  deletePolicy(policyId: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/policy/${policyId}`);
  }

  // Get all policies
  getAllPolicies(): Observable<any> {
    return this.http.get(`${this.apiUrl}/policies`);
  }

  createAgent(agentData: {
    name: string;
    email: string;
    password: string;
  }): Observable<any> {
    return this.http.post(`${this.apiUrl}/agent`, agentData);
  }

  // Get all agents
  getAllAgents(): Observable<any> {
    return this.http.get(`${this.apiUrl}/agents`);
  }

  getAllPurchasedPolicies(): Observable<any> {
    return this.http.get(`${this.apiUrl}/allpurchasedpolicies`);
  }

  assignAgentToPolicy(policyId: string, agentId: string): Observable<any> {
    return this.http.put(
      `http://localhost:5000/api/v1/admin/policies/${policyId}/assign`,
      { assignedAgentId: agentId }
    );
  }

  // List claims
  getAllClaims(): Observable<any> {
    return this.http.get('http://localhost:5000/api/v1/claimslist');
  }

  // Claim details
  getClaimDetail(claimId: string): Observable<any> {
    return this.http.get(`http://localhost:5000/api/v1/claims/${claimId}`);
  }

  // Update claim status
  updateClaimStatus(
    claimId: string,
    payload: { status: string; notes?: string }
  ): Observable<any> {
    return this.http.put(
      `http://localhost:5000/api/v1/claims/${claimId}/status`,
      payload
    );
  }

  getAuditLogs(): Observable<any> {
    return this.http.get(`${this.apiUrl}/audit-logs`);
  }

  getSummary(): Observable<any> {
    return this.http.get(`${this.apiUrl}/summary`);
  }
}
