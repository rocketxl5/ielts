import { lazy } from 'react';
import { withSuspense } from '@hoc';

export const Forms = {
  Signin: withSuspense(lazy(() => import('./Forms/Signin'))),
  Signup: withSuspense(lazy(() => import('./Forms/Signup'))),
  // ...
};