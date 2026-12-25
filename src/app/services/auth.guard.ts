
import { inject, PLATFORM_ID } from '@angular/core';

import { isPlatformBrowser } from '@angular/common';

import {
  CanActivateFn,
  Router
} from '@angular/router';

import { AuthService } from './auth.service';

export const authGuard: CanActivateFn = (route) => {

  const platformId = inject(PLATFORM_ID);
  const authService = inject(AuthService);
  const router = inject(Router);

  // Allow server rendering without checking browser sessionStorage.
  // Authentication will be checked in the browser.
  if (!isPlatformBrowser(platformId)) {
    return true;
  }

  // Check if user is logged in
  if (!authService.isAuthenticated()) {
    return router.createUrlTree(['/login']);
  }

  // Check allowed roles
  const allowedRoles = route.data['roles'] as string[] | undefined;

  const currentUser = authService.getCurrentUser();

  if (!currentUser) {
    return router.createUrlTree(['/login']);
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(currentUser.role)
  ) {
    return router.createUrlTree([
      authService.getDashboardRoute()
    ]);
  }

  return true;
};
