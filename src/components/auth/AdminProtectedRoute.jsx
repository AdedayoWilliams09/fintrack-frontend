// FILE: frontend/src/components/auth/AdminProtectedRoute.jsx
// COMPLETE - Create this new file

import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 * AdminProtectedRoute Component
 * 
 * Child Explanation:
 * "This is like a special guard that only lets admin users through the door."
 * 
 * Technical Explanation:
 * "Route guard that checks authentication and admin role.
 * Redirects to /login if not authenticated, or /dashboard if not admin."
 */
const AdminProtectedRoute = ({ children }) => {
  const { user, isAuthenticated } = useSelector((state) => state.auth);

  // Not logged in → go to login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // Logged in but not admin → go to dashboard
  if (user?.role !== 'admin') {
    return <Navigate to="/dashboard" replace />;
  }

  // Admin user → render children
  return children;
};

export default AdminProtectedRoute;