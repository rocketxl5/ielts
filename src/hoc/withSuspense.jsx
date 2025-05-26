// utils/withSuspense.js
import { Suspense } from 'react'

export const withSuspense = (Component) => {
  const Wrapped = (props) => (
    <Suspense fallback={null}>
      <Component {...props} />
    </Suspense>
  )
  Wrapped.displayName = `WithSuspense(${Component.displayName || Component.name || 'Component'})`
  return Wrapped
}
