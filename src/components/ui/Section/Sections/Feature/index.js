import { lazy } from 'react';
import { FallbackLoader } from '@components';
import { withSuspense } from '@hoc';

export const FeatureSection = withSuspense(lazy(() => import('./FeatureSection.jsx')), FallbackLoader)