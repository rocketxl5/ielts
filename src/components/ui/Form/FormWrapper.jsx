import { Forms } from './Forms.jsx';
import { withSuspense } from '@hoc';
import { capitalize } from '@utils';

export const FormWrapper = ({ type, ...rest }) => {
  // console.log(rest);

  const Component = Forms[capitalize(type)];

  if (!Component) {
    console.warn(`Unknown form type: ${type}`);
    return null;
  }

  return <Component {...rest} />;
};
