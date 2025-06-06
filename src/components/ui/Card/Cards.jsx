import { lazy } from 'react';
import { withSuspense } from '@hoc';

export const Cards = {
  Course: withSuspense(lazy(() => import('./CardType/Course'))),
  Mocktest: withSuspense(lazy(() => import('./CardType/Mocktest'))),
  Teacher: withSuspense(lazy(() => import('./CardType/Teacher'))),
  Testimonial: withSuspense(lazy(() => import('./CardType/Testimonial'))),
  // ...
};
