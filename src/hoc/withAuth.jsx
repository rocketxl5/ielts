import { Navigate } from 'react-router-dom'
import { useAuthContext } from '@contexts'

export function withAuth(Component, requiredRole = null) {
  return function AuthenticatedComponent(props) {
    const { user, isLoading } = useAuthContext

    if (isLoading) return null // or <Spinner /> if you have one
    if (!user) return <Navigate to="/login" replace />
    if (requiredRole && user.role !== requiredRole) {
      return <Navigate to="/unauthorized" replace />
    }

    return <Component {...props} />
  }
}