import { lazy } from 'react';
import { FallbackLoader } from '@components';
import { withSuspense } from '@hoc';

export const Feature = withSuspense(lazy(() => import('./Feature.jsx')), FallbackLoader)