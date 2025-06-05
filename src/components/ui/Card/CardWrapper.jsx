// components/Card/CardWrapper.jsx
import { Card } from './Card';
import { capitalize } from '@utils';

export const CardWrapper = ({type, ...rest}) => {
  // console.log(rest);
  
  const Component = Card[capitalize(type)];

  if (!Component) {
    // console.warn(`Unknown card type: ${type}`);
    return null;
  }

  return <Component {...rest} />;
};
