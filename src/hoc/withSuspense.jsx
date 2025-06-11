// utils/withSuspense.js
import { Suspense } from 'react'

export const withSuspense = (Component, FallbackComponent = null) => {
  const Wrapped = (props) => (
    <Suspense
      fallback={FallbackComponent ? <FallbackComponent /> : FallbackComponent}
    >
      <Component {...props} />
    </Suspense>
  );
  Wrapped.displayName = `WithSuspense(${Component.displayName || Component.name || 'Component'})`;
  return Wrapped;
};
