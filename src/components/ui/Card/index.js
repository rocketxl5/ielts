import { lazy } from 'react';
import { withSuspense } from '@hoc';
import * as CardType from './CardType'
import { FallbackLoader } from '@helpers';

export const Card = {
  Course: withSuspense(lazy(() => import('./CardType/CourseCard')),
    FallbackLoader),
  Teacher: withSuspense(lazy(() => import('./CardType/TeacherCard')),
    FallbackLoader),
  Mocktest: withSuspense(lazy(() => import('./CardType/MocktestCard')),
    FallbackLoader),
  Testimonial: withSuspense(lazy(() => import('./CardType/TestimonialCard')),
    FallbackLoader),
};
