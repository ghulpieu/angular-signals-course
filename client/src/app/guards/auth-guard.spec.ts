import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { AuthService } from '../services/auth-service';
import { isUserAuthenticated } from './auth-guard';

describe('isUserAuthenticated', () => {
  // Mock AuthService with a Vitest spy (works whether isLoggedIn is a signal or a standard method)
  const mockAuthService = {
    isLoggedIn: vi.fn(),
  };

  let router: Router;

  // Dummy snapshots since the guard prefixes both parameters with underscores
  const dummyRoute = {} as ActivatedRouteSnapshot;
  const dummyState = {} as RouterStateSnapshot;

  beforeEach(() => {
    vi.clearAllMocks();

    TestBed.configureTestingModule({
      providers: [{ provide: AuthService, useValue: mockAuthService }],
    });

    router = TestBed.inject(Router);
  });

  it('should return true when the user is logged in', () => {
    mockAuthService.isLoggedIn.mockReturnValue(true);

    const result = TestBed.runInInjectionContext(() => isUserAuthenticated(dummyRoute, dummyState));

    expect(result).toBe(true);
    expect(mockAuthService.isLoggedIn).toHaveBeenCalledOnce();
  });

  it('should return a UrlTree redirecting to /login when the user is not logged in', () => {
    mockAuthService.isLoggedIn.mockReturnValue(false);
    const expectedUrlTree = router.parseUrl('/login');

    const result = TestBed.runInInjectionContext(() => isUserAuthenticated(dummyRoute, dummyState));

    expect(result).toBeInstanceOf(UrlTree);
    expect(result).toEqual(expectedUrlTree);
    expect(router.serializeUrl(result as UrlTree)).toBe('/login');
  });
});
