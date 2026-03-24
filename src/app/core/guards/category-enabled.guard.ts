import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { from, map, switchMap, take } from 'rxjs';

import { FeatureFlagsService } from '../services/feature-flags.service';

function checkCategoryRouteEnabled() {
  const featureFlags = inject(FeatureFlagsService);
  const router = inject(Router);

  return from(featureFlags.init()).pipe(
    switchMap(() => featureFlags.categoryCreationEnabled$),
    take(1),
    map((enabled) => (enabled ? true : router.createUrlTree(['/tasks'])))
  );
}

export const categoryEnabledCanMatch: CanMatchFn = () => checkCategoryRouteEnabled();
export const categoryEnabledCanActivate: CanActivateFn = () => checkCategoryRouteEnabled();
