import { lazy } from 'react';
import {withSuspense} from '@hoc';

export const Grid = {
  Default: withSuspense(lazy(() => import('./Layouts/Default'))),
  Split: withSuspense(lazy(() => import('./Layouts/Split'))),
  Masonry: withSuspense(lazy(() => import('./Layouts/Masonry'))),
  Overlay: withSuspense(lazy(() => import('./Layouts/Overlay'))),
  ResponsiveRow: withSuspense(lazy(() => import('./Layouts/ResponsiveRow'))),
  Row: withSuspense(lazy(() => import('./Layouts/Row'))),
  Column: withSuspense(lazy(() => import('./Layouts/Column'))),
  Grid3: withSuspense(lazy(() => import('./Layouts/Grid3'))),
  Grid4: withSuspense(lazy(() => import('./Layouts/Grid4'))),
  Stacked: withSuspense(lazy(() => import('./Layouts/Stacked'))),
  List: withSuspense(lazy(() => import('./Layouts/List')))
};
