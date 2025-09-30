import { CanActivateFn } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  const token = localStorage.getItem('token');
  const role = localStorage.getItem('role');
  if (role !== 'customer' || !token) {
    alert('Access denied. Customers only.');
    return false;
  }
  return true;
};
