import { lazy } from 'react';
import { FallbackLoader } from '@components';
import { withSuspense } from '@hoc';

export const PageSection = withSuspense(lazy(() => import('./PageSection.jsx')), FallbackLoader)