import { lazy } from 'react';
import { withSuspense } from '@hoc';
import { FallbackLoader } from '@helpers';

export const PageSection = withSuspense(lazy(() => import('./PageSection.jsx')), FallbackLoader)