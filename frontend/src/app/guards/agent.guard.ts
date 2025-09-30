import { CanActivateFn } from '@angular/router';

export const agentGuard: CanActivateFn = (route, state) => {
  const role = localStorage.getItem('role');
  const token = localStorage.getItem('token');
  if (role !== 'agent' || !token) {
    alert('Access denied. Agents only.');
    return false;
  }
  return true;
};
