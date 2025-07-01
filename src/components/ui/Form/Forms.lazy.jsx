import { lazy } from 'react';
import { FallbackLoader } from '@helpers';
import { withSuspense } from '@hoc';

export const Forms = {
  Auth: withSuspense(
    lazy(() => import('./Forms/Auth')),
    FallbackLoader
  ),
  // ...
};