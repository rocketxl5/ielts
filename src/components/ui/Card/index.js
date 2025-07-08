import { lazy } from 'react';
import { withSuspense } from '@hoc';
import * as Cards from './Cards'
import { FallbackLoader } from '@helpers';

export const Card = {
  Course: withSuspense(lazy(() => import('./Cards/CourseCard')),
    FallbackLoader),
  Teacher: withSuspense(lazy(() => import('./Cards/TeacherCard')),
    FallbackLoader),
  Mocktest: withSuspense(lazy(() => import('./Cards/MocktestCard')),
    FallbackLoader),
  Testimonial: withSuspense(lazy(() => import('./Cards/TestimonialCard')),
    FallbackLoader),
};
