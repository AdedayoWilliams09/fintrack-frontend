// FILE: frontend/src/components/auth/ProtectedRoute.jsx
// UPDATED - With Redux direct integration

import { Navigate, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';

/**
 *  Protected Route Component
 * 
 *  Child Explanation:
 * "This is like a VIP door. Only people who are logged in can go through it.
 * If you're not logged in, it sends you to the login page first."
 * 
 *  Technical Explanation:
 * "A route guard that checks Redux auth state and redirects unauthenticated
 * users to the login page. Uses Redux directly instead of the useAuth hook
 * for better performance and consistency."
 */
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated, isLoading } = useSelector((state) => state.auth);
  const location = useLocation();

  // Show loading spinner while checking authentication
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-purple-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  // If not authenticated, redirect to login with return URL
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // If authenticated, render children
  return children;
};

export default ProtectedRoute;