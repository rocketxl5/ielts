import { lazy } from 'react';
import { withSuspense } from '@hoc';

export const Sections = {
  Nav: withSuspense(lazy(() => import('./Footer/Nav.jsx'))),
  Contact: withSuspense(lazy(() => import('./Footer/Contact.jsx'))),
  Social: withSuspense(lazy(() => import('./Footer/Social.jsx'))),
};
