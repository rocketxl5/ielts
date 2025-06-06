// components/Card/CardWrapper.jsx
import { Cards } from './Cards.jsx';
import { capitalize } from '@utils';

export const CardWrapper = ({ type, ...rest }) => {
  const Component = Cards[capitalize(type)];

  if (!Component) {
    // console.warn(`Unknown card type: ${type}`);
    return null;
  }

  return <Component {...rest} />;
};
