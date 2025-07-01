import { lazy } from 'react';
import { FallbackLoader } from '@helpers';
import { withSuspense } from '@hoc';

export const FooterSections = {
    Legal: withSuspense(lazy(() => import('./Legal.jsx')), FallbackLoader),
    Contact: withSuspense(lazy(() => import('./Contact.jsx')), FallbackLoader),
    Social: withSuspense(lazy(() => import('./Social.jsx')), FallbackLoader),
}