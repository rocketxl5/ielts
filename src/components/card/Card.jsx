import { lazy } from 'react';
import { withSuspense } from '@hoc';

export const Card = {
  Course: withSuspense(lazy(() => import('./CardType/Course'))),
  MocTest: withSuspense(lazy(() => import('./CardType/MockTest'))),
  Teacher: withSuspense(lazy(() => import('./CardType/Teacher'))),
  Testimonial: withSuspense(lazy(() => import('./CardType/Testimonial'))),
  // ...
}
