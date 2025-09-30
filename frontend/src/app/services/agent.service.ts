import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AgentService {

  private apiUrl = 'http://localhost:5000/api/v1/agent';
  private baseUrl = 'http://localhost:5000/api/v1';

  constructor(private http: HttpClient) {}

  getCustomers(): Observable<any> {
    return this.http.get(`${this.apiUrl}/customers`);
  }

  getCustomerPolicies(userId: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/customer/${userId}/policies`);
  }

  // Get claims list (from /claimslist)
  getClaimsList(): Observable<any> {
    return this.http.get(`${this.baseUrl}/claimslist`);
  }

  // Approve claim with PUT (to /agent/approveclaim/:claimid)
  approveClaim(claimId: string, data: { status: string; notes: string }): Observable<any> {
    return this.http.put(`${this.baseUrl}/agent/approveclaim/${claimId}`, data);
  }

  getAllCustomerClaims(): Observable<any> {
    return this.http.get(`${this.apiUrl}/claims`);
  }
}
