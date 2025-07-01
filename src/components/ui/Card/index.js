import { withSuspense } from '@hoc';
import { lazy } from 'react';

export const Card = {
  Course: withSuspense(lazy(() => import('./CardType/Course'))),
  Teacher: withSuspense(lazy(() => import('./CardType/Teacher'))),
  Mocktest: withSuspense(lazy(() => import('./CardType/Mocktest'))),
  Testimonial: withSuspense(lazy(() => import('./CardType/Testimonial'))),
  // Add more card types as needed
  Teacher: withSuspense(lazy(() => import('./CardType/Teacher'))),
};
