import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class CustomerService {
  private apiUrl = 'http://localhost:5000/api/v1/customer';

  constructor(private http: HttpClient) {}

  getAllPolicies(): Observable<any> {
    return this.http.get(`${this.apiUrl}/allpolicies`);
  }

  getPolicyDetails(policyId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/policies/${policyId}`);
  }

  getAgents(): Observable<any> {
    return this.http.get(`${this.apiUrl}/agents`);
  }

  purchasePolicy(policyId: string, purchaseData: any): Observable<any> {
    return this.http.post(
      `${this.apiUrl}/policies/${policyId}/purchase`,
      purchaseData
    );
  }
  getMyPolicies(): Observable<any> {
    return this.http.get(`${this.apiUrl}/mypolicies`);
  }

  cancelPolicy(policyId: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/policies/${policyId}/cancel`, {});
  }

  recordPayment(paymentData: {
    policyId: string;
    amount: number;
    method: string;
    reference: string;
  }): Observable<any> {
    return this.http.post('http://localhost:5000/api/v1/payments', paymentData);
  }

  getUserPayments(): Observable<any> {
    return this.http.get('http://localhost:5000/api/v1/payments/user');
  }

  submitClaim(claimData: {
    policyId: string;
    incidentDate: string;
    description: string;
    amount: number;
  }): Observable<any> {
    return this.http.post(
      'http://localhost:5000/api/v1/submit-claims',
      claimData
    );
  }

  getClaimsList(): Observable<any> {
    return this.http.get('http://localhost:5000/api/v1/claimslist');
  }
}
