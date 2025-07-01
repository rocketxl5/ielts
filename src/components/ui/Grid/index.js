import { lazy } from 'react';
import {withSuspense} from '@hoc';
import { FallbackLoader } from '@helpers';

export const Grid = {
  Default: withSuspense(lazy(() => import('./Layouts/Default')), FallbackLoader),
  Split: withSuspense(lazy(() => import('./Layouts/Split')), FallbackLoader),
  Masonry: withSuspense(lazy(() => import('./Layouts/Masonry')), FallbackLoader),
  Overlay: withSuspense(lazy(() => import('./Layouts/Overlay')), FallbackLoader),
  ResponsiveRow: withSuspense(lazy(() => import('./Layouts/ResponsiveRow')), FallbackLoader),
  Row: withSuspense(lazy(() => import('./Layouts/Row')), FallbackLoader),
  Column: withSuspense(lazy(() => import('./Layouts/Column')), FallbackLoader),
  Grid3: withSuspense(lazy(() => import('./Layouts/Grid3')), FallbackLoader),
  Grid4: withSuspense(lazy(() => import('./Layouts/Grid4')), FallbackLoader),
  Stacked: withSuspense(lazy(() => import('./Layouts/Stacked')), FallbackLoader),
  List: withSuspense(lazy(() => import('./Layouts/List')), FallbackLoader)
};
