import { Suspense, lazy } from 'react';

const registry = {
  Nav: lazy(() => import('./Footer/Nav.jsx')),
  Contact: lazy(() => import('./Footer/Contact.jsx')),
  Social: lazy(() => import('./Footer/Social.jsx')),
};

export const Section = {
  Footer: ({ type, section }) => {
    const Component = registry[type];

    if (!Component) {
      console.warn(`Section component "${type}" not found.`);
      return null;
    }
    const { key, ...rest } = section;
    return (
      <Suspense fallback={null}>
        <Component {...rest} />
      </Suspense>
    );
  },
};
