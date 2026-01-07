import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  const token = localStorage.getItem('token'); // check if user is logged in

  if (token) {
    return true; // allow access
  } else {
    alert('Only logged-in users can explore the site. Please login.');
    router.navigate(['/login']);
    return false; // block access
  }
};
