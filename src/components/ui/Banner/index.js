import { lazy } from 'react';
import { withSuspense } from '@hoc';
import * as Banners from './Banners'
import { FallbackLoader } from '@helpers';

export const Banner = {
  Course: withSuspense(lazy(() => import('./Banners/CourseBanner')),
    FallbackLoader),
  Courses: withSuspense(lazy(() => import('./Banners/CoursesBanner')),
    FallbackLoader)
};