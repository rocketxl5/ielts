import { Forms } from './Forms.jsx';
import { withSuspense } from '@hoc';
import { capitalize } from '@utils';

export const FormWrapper = ({ form }) => {
  const { type, ...rest } = form;
  const Component = Forms[capitalize(type)];

  if (!Component) {
    console.warn(`Unknown form type: ${type}`);
    return null;
  }

  return <Component {...rest} />;
};
