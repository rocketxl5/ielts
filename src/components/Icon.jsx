import { IconContext } from 'react-icons';
import { icons } from './buttons/iconRegistry';

export const Icon = (props) => {
  const { type, value } = props;

  return (
    <IconContext.Provider value={{ ...value }}>
      {icons[type]}
    </IconContext.Provider>
  );
};
