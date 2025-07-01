import { lazy } from 'react';
import { FallbackLoader } from '@helpers';
import { withSuspense } from '@hoc';

export const FeatureSection = withSuspense(lazy(() => import('./FeatureSection.jsx')), FallbackLoader)