import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { CustomerService } from './customer.service';

describe('CustomerService', () => {
  let service: CustomerService;
  let httpMock: HttpTestingController;

  const apiUrl = 'http://localhost:5000/api/v1/customer';

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule],
      providers: [CustomerService]
    });
    service = TestBed.inject(CustomerService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify(); // Ensure no outstanding requests
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should fetch all policies', () => {
    const mockData = [{ id: '1', name: 'Policy A' }];
    service.getAllPolicies().subscribe(data => {
      expect(data).toEqual(mockData);
    });

    const req = httpMock.expectOne(`${apiUrl}/allpolicies`);
    expect(req.request.method).toBe('GET');
    req.flush(mockData);
  });

  it('should fetch policy details', () => {
    const mockPolicy = { id: '123', name: 'Health Policy' };
    service.getPolicyDetails('123').subscribe(data => {
      expect(data).toEqual(mockPolicy);
    });

    const req = httpMock.expectOne(`${apiUrl}/policies/123`);
    expect(req.request.method).toBe('GET');
    req.flush(mockPolicy);
  });

  it('should fetch agents', () => {
    const mockAgents = [{ id: 'a1', name: 'Agent 1' }];
    service.getAgents().subscribe(data => {
      expect(data).toEqual(mockAgents);
    });

    const req = httpMock.expectOne(`${apiUrl}/agents`);
    expect(req.request.method).toBe('GET');
    req.flush(mockAgents);
  });

  it('should purchase a policy', () => {
    const mockResponse = { success: true };
    const purchaseData = { userId: 'u1', premium: 500 };
    service.purchasePolicy('p1', purchaseData).subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/policies/p1/purchase`);
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(purchaseData);
    req.flush(mockResponse);
  });

  it('should fetch my policies', () => {
    const mockPolicies = [{ id: 'p1' }];
    service.getMyPolicies().subscribe(data => {
      expect(data).toEqual(mockPolicies);
    });

    const req = httpMock.expectOne(`${apiUrl}/mypolicies`);
    expect(req.request.method).toBe('GET');
    req.flush(mockPolicies);
  });

  it('should cancel a policy', () => {
    const mockResponse = { success: true };
    service.cancelPolicy('p1').subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne(`${apiUrl}/policies/p1/cancel`);
    expect(req.request.method).toBe('PUT');
    expect(req.request.body).toEqual({});
    req.flush(mockResponse);
  });

  it('should record a payment', () => {
    const paymentData = { policyId: 'p1', amount: 1000, method: 'UPI', reference: 'txn123' };
    const mockResponse = { success: true };

    service.recordPayment(paymentData).subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/v1/payments');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(paymentData);
    req.flush(mockResponse);
  });

  it('should fetch user payments', () => {
    const mockPayments = [{ id: 'pay1', amount: 200 }];
    service.getUserPayments().subscribe(data => {
      expect(data).toEqual(mockPayments);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/v1/payments/user');
    expect(req.request.method).toBe('GET');
    req.flush(mockPayments);
  });

  it('should submit a claim', () => {
    const claimData = { policyId: 'p1', incidentDate: '2025-09-01', description: 'Accident', amount: 5000 };
    const mockResponse = { success: true };

    service.submitClaim(claimData).subscribe(res => {
      expect(res).toEqual(mockResponse);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/v1/submit-claims');
    expect(req.request.method).toBe('POST');
    expect(req.request.body).toEqual(claimData);
    req.flush(mockResponse);
  });

  it('should get claims list', () => {
    const mockClaims = [{ id: 'c1', status: 'pending' }];
    service.getClaimsList().subscribe(data => {
      expect(data).toEqual(mockClaims);
    });

    const req = httpMock.expectOne('http://localhost:5000/api/v1/claimslist');
    expect(req.request.method).toBe('GET');
    req.flush(mockClaims);
  });
});
