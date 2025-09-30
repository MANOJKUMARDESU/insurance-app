import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SignupComponent } from './signup.component';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

describe('SignupComponent', () => {
  let component: SignupComponent;
  let fixture: ComponentFixture<SignupComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['register']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [SignupComponent],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SignupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1. Component should create
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // 2. Should show message if fields are empty
  it('should show validation message if fields are empty', () => {
    component.signupData = { name: '', email: '', password: '', role: '' };
    component.onSignup();
    expect(component.message).toBe('Please fill all the fields');
  });

  // 3. Should call AuthService.register when form is valid
  it('should call authService.register when form is valid', () => {
    const mockResponse = { message: 'Success', token: '123', newUser: { role: 'customer' } };
    authServiceSpy.register.and.returnValue(of(mockResponse));

    component.signupData = { name: 'John', email: 'john@test.com', password: '12345', role: 'customer' };
    component.onSignup();

    expect(authServiceSpy.register).toHaveBeenCalledWith(component.signupData);
    expect(component.message).toBe('Success');
  });

  // 4. Should save token and navigate for role "customer"
  it('should navigate to /customer when role is customer', () => {
    const mockResponse = {
      message: 'Registered',
      token: 'abc123',
      newUser: { role: 'customer' }
    };
    authServiceSpy.register.and.returnValue(of(mockResponse));

    component.signupData = { name: 'User', email: 'u@test.com', password: '123', role: 'customer' };
    component.onSignup();

    expect(localStorage.getItem('token')).toBe('abc123');
    expect(localStorage.getItem('role')).toBe('customer');
    expect(routerSpy.navigate).toHaveBeenCalledWith(['/customer']);
  });

  // 5. Should handle error response
  it('should set message on error response', () => {
    authServiceSpy.register.and.returnValue(
      throwError(() => ({ error: { message: 'Failed' } }))
    );

    component.signupData = { name: 'Error', email: 'err@test.com', password: '123', role: 'customer' };
    component.onSignup();

    expect(component.message).toBe('Failed');
  });

    // 6. Should not call authService.register if fields are empty
  it('should not call authService.register when validation fails', () => {
    component.signupData = { name: '', email: '', password: '', role: '' };
    component.onSignup();
    expect(authServiceSpy.register).not.toHaveBeenCalled();
  });

  // 7. Should use default success message if response has no message
  it('should use default message when response.message is missing', () => {
    const mockResponse = { token: 't1', newUser: { role: 'customer' } };
    authServiceSpy.register.and.returnValue(of(mockResponse));

    component.signupData = { name: 'Jane', email: 'jane@test.com', password: '12345', role: 'customer' };
    component.onSignup();

    expect(component.message).toBe('Registration successful');
  });

  // 8. Should navigate to /admin for admin role
  it('should navigate to /admin when role is admin', () => {
    const mockResponse = { message: 'Admin ok', token: 't2', newUser: { role: 'admin' } };
    authServiceSpy.register.and.returnValue(of(mockResponse));

    component.signupData = { name: 'Admin', email: 'a@test.com', password: '123', role: 'admin' };
    component.onSignup();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/admin']);
  });

  // 9. Should navigate to /agent for agent role
  it('should navigate to /agent when role is agent', () => {
    const mockResponse = { message: 'Agent ok', token: 't3', newUser: { role: 'agent' } };
    authServiceSpy.register.and.returnValue(of(mockResponse));

    component.signupData = { name: 'Agent', email: 'ag@test.com', password: '123', role: 'agent' };
    component.onSignup();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/agent']);
  });

  // 10. Should navigate to /login for unknown role
  it('should navigate to /login when role is unknown', () => {
    const mockResponse = { message: 'Unknown role', token: 't4', newUser: { role: 'weird' } };
    authServiceSpy.register.and.returnValue(of(mockResponse));

    component.signupData = { name: 'X', email: 'x@test.com', password: '123', role: 'weird' };
    component.onSignup();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });

  // 11. Should not navigate if token is missing
  it('should not navigate if no token is returned', () => {
    const mockResponse = { message: 'No token', newUser: { role: 'customer' } };
    authServiceSpy.register.and.returnValue(of(mockResponse));

    component.signupData = { name: 'Tokenless', email: 't@test.com', password: '123', role: 'customer' };
    component.onSignup();

    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  // // 12. Should not save role if newUser is missing
  // it('should not set role if response.newUser is missing', () => {
  //   const mockResponse = { message: 'No user', token: 't5' };
  //   authServiceSpy.register.and.returnValue(of(mockResponse));

  //   component.signupData = { name: 'Ghost', email: 'ghost@test.com', password: '123', role: 'customer' };
  //   component.onSignup();

  //   expect(localStorage.getItem('role')).toBeNull();
  // });

  // 13. Should show "Registration failed" if error has no message
  it('should show default error message when error has no message', () => {
    authServiceSpy.register.and.returnValue(throwError(() => ({ error: {} })));

    component.signupData = { name: 'Err', email: 'err@test.com', password: '123', role: 'customer' };
    component.onSignup();

    expect(component.message).toBe('Registration failed');
  });

  // 14. Should overwrite old token in localStorage
  it('should overwrite old token if new one provided', () => {
    localStorage.setItem('token', 'oldToken');

    const mockResponse = { message: 'Overwrite', token: 'newToken', newUser: { role: 'customer' } };
    authServiceSpy.register.and.returnValue(of(mockResponse));

    component.signupData = { name: 'User', email: 'user@test.com', password: '123', role: 'customer' };
    component.onSignup();

    expect(localStorage.getItem('token')).toBe('newToken');
  });

  // 15. Should update message after multiple signup attempts
  it('should update message on multiple signups', () => {
    const firstResponse = { message: 'First success', token: 't1', newUser: { role: 'customer' } };
    const secondResponse = { message: 'Second success', token: 't2', newUser: { role: 'admin' } };

    authServiceSpy.register.and.returnValues(of(firstResponse), of(secondResponse));

    component.signupData = { name: 'Test', email: 'test@test.com', password: '123', role: 'customer' };
    component.onSignup();
    expect(component.message).toBe('First success');

    component.onSignup();
    expect(component.message).toBe('Second success');
  });

});
