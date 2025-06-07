import { lazy } from 'react';
import { withSuspense } from '@hoc';

export const Forms = {
  Auth: withSuspense(lazy(() => import('./Forms/Auth'))),
  // ...
};