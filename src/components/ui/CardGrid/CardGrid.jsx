import { GridBase } from './GridBase';
import { Grids } from './Grids';
import { withSuspense } from '@hoc';
import { capitalize } from '@utils';

export const CardGrid = ({ cards = [], type = 'default', className = '' }) => {
  const Layout = Grids[capitalize(type)] || Grids.Default;

  return (
    <GridBase className={className}>
      <Layout cards={cards} />
    </GridBase>
  );
};
