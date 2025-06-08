import { Forms } from './Forms.lazy.jsx';
import { withSuspense } from '@hoc';
import { capitalize } from '@utils';

export const Form = ({ type, form }) => {
  const Component = Forms[capitalize(type)];

  if (!Component) {
    console.warn(`Unknown form type: ${type}`);
    return null;
  }

  // return <Component {...form} />;
  return <></>;
};
