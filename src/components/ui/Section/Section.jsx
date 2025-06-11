import { Sections } from './Sections';
import { capitalize } from '@utils';

export const Section = {
  Footer: ({ type, ...rest }) => {
    const Component = Sections[capitalize(type)];
    if (!Component) {
      console.warn(`Section component "${type}" not found.`);
      return null;
    }
    return <Component {...rest} />;
  },
};
