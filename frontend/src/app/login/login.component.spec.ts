import { ComponentFixture, TestBed } from '@angular/core/testing';
import { LoginComponent } from './login.component';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { of, throwError } from 'rxjs';

describe('LoginComponent', () => {
  let component: LoginComponent;
  let fixture: ComponentFixture<LoginComponent>;
  let authServiceSpy: jasmine.SpyObj<AuthService>;
  let routerSpy: jasmine.SpyObj<Router>;

  beforeEach(async () => {
    authServiceSpy = jasmine.createSpyObj('AuthService', ['login']);
    routerSpy = jasmine.createSpyObj('Router', ['navigate']);

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        { provide: AuthService, useValue: authServiceSpy },
        { provide: Router, useValue: routerSpy }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // 1. Component creation
  it('should create', () => {
    expect(component).toBeTruthy();
  });

  // 2. Should show validation message if email/password missing
  it('should show error if fields are empty', () => {
    component.loginData = { email: '', password: '' };
    component.onLogin();
    expect(component.message).toBe('Please enter both email and password');
  });

  // 3. Should call AuthService.login on valid data
  it('should call authService.login when form is valid', () => {
    const mockResponse = { message: 'Login successful', token: 'abc123', user: { role: 'customer' } };
    authServiceSpy.login.and.returnValue(of(mockResponse));

    component.loginData = { email: 'test@test.com', password: '12345' };
    component.onLogin();

    expect(authServiceSpy.login).toHaveBeenCalledWith(component.loginData);
    expect(component.message).toBe('Login successful');
  });

  // 4. Should store token and role in localStorage
  it('should save token and role in localStorage', () => {
    const mockResponse = { message: 'OK', token: 'xyz123', user: { role: 'agent' } };
    authServiceSpy.login.and.returnValue(of(mockResponse));

    component.loginData = { email: 'a@b.com', password: '123' };
    component.onLogin();

    expect(localStorage.getItem('token')).toBe('xyz123');
    expect(localStorage.getItem('role')).toBe('agent');
  });

  // 5. Should navigate based on role
  it('should navigate to /admin for admin role', () => {
    const mockResponse = { message: 'Admin Login', token: 't1', user: { role: 'admin' } };
    authServiceSpy.login.and.returnValue(of(mockResponse));

    component.loginData = { email: 'admin@test.com', password: '123' };
    component.onLogin();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/admin']);
  });

  it('should navigate to /customer for customer role', () => {
    const mockResponse = { message: 'Customer Login', token: 't2', user: { role: 'customer' } };
    authServiceSpy.login.and.returnValue(of(mockResponse));

    component.loginData = { email: 'cust@test.com', password: '123' };
    component.onLogin();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/customer']);
  });

  // 6. Should handle login error
  it('should set message on error response', () => {
    authServiceSpy.login.and.returnValue(
      throwError(() => ({ error: { message: 'Invalid credentials' } }))
    );

    component.loginData = { email: 'wrong@test.com', password: 'bad' };
    component.onLogin();

    expect(component.message).toBe('Invalid credentials');
  });

    // 7. Should not call authService.login if fields are empty
  it('should not call authService.login if email/password are missing', () => {
    component.loginData = { email: '', password: '' };
    component.onLogin();
    expect(authServiceSpy.login).not.toHaveBeenCalled();
  });

  // 8. Should handle unexpected error without message
  it('should show "Login failed" if error has no message', () => {
    authServiceSpy.login.and.returnValue(throwError(() => ({ error: {} })));

    component.loginData = { email: 'x@y.com', password: '123' };
    component.onLogin();

    expect(component.message).toBe('Login failed');
  });

  // 9. Should navigate to /login for unknown role
  it('should navigate to /login for unknown role', () => {
    const mockResponse = { message: 'Unknown Role', token: 't3', user: { role: 'other' } };
    authServiceSpy.login.and.returnValue(of(mockResponse));

    component.loginData = { email: 'weird@role.com', password: '123' };
    component.onLogin();

    expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  });

  // // 10. Should not store role if user object missing
  // it('should not set role if response.user is undefined', () => {
  //   const mockResponse = { message: 'Token only', token: 'tok123' };
  //   authServiceSpy.login.and.returnValue(of(mockResponse));

  //   component.loginData = { email: 't@t.com', password: '123' };
  //   component.onLogin();

  //   expect(localStorage.getItem('role')).toBeNull();
  // });

  // 11. Should overwrite existing token in localStorage
  it('should replace old token in localStorage', () => {
    localStorage.setItem('token', 'oldToken');

    const mockResponse = { message: 'Re-login', token: 'newToken', user: { role: 'customer' } };
    authServiceSpy.login.and.returnValue(of(mockResponse));

    component.loginData = { email: 'test@t.com', password: '123' };
    component.onLogin();

    expect(localStorage.getItem('token')).toBe('newToken');
  });

  // 12. Should call router.navigate once per login
  it('should call router.navigate only once', () => {
    const mockResponse = { message: 'Agent Login', token: 't5', user: { role: 'agent' } };
    authServiceSpy.login.and.returnValue(of(mockResponse));

    component.loginData = { email: 'agent@test.com', password: '123' };
    component.onLogin();

    expect(routerSpy.navigate.calls.count()).toBe(1);
  });

  // 13. Should not navigate if token missing
  it('should not navigate if token is not returned', () => {
    const mockResponse = { message: 'No token', user: { role: 'admin' } };
    authServiceSpy.login.and.returnValue(of(mockResponse));

    component.loginData = { email: 'notoken@test.com', password: '123' };
    component.onLogin();

    expect(routerSpy.navigate).not.toHaveBeenCalled();
  });

  // 14. Should keep message updated if new login attempted
  it('should update message after multiple login attempts', () => {
    const firstResponse = { message: 'First try', token: 't1', user: { role: 'customer' } };
    const secondResponse = { message: 'Second try', token: 't2', user: { role: 'admin' } };

    authServiceSpy.login.and.returnValues(of(firstResponse), of(secondResponse));

    component.loginData = { email: 'test@t.com', password: '123' };
    component.onLogin();
    expect(component.message).toBe('First try');

    component.onLogin();
    expect(component.message).toBe('Second try');
  });

  // 15. Should keep previous message if login called without input change
  it('should not clear message if login blocked by validation', () => {
    component.message = 'Old message';
    component.loginData = { email: '', password: '' };
    component.onLogin();
    expect(component.message).toBe('Please enter both email and password');
  });

  // 16. Should not throw if response.user.role is null
  // it('should safely handle null role in response.user', () => {
  //   const mockResponse = { message: 'Null role', token: 't6', user: { role: null } };
  //   authServiceSpy.login.and.returnValue(of(mockResponse));

  //   component.loginData = { email: 'null@role.com', password: '123' };
  //   component.onLogin();

  //   expect(routerSpy.navigate).toHaveBeenCalledWith(['/login']);
  // });

});
