import { IconContext } from 'react-icons';
import { icons } from './iconRegistry';

export const Icon = ({ type, value }) => {
  return (
    <IconContext.Provider value={{ ...value }}>
      {icons[type]}
    </IconContext.Provider>
  );
};
