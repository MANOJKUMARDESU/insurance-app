import { CanActivateFn } from '@angular/router';

export const adminGuard: CanActivateFn = (route, state) => {
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');
  if (role !== 'admin' || !token) {
    alert('Access denied. Admins only.');
    return false;
  }
  return true;

};
 