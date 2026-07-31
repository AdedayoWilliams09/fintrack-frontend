// FILE: frontend/src/hooks/useAuth.js


import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { 
  login, 
  register,
  logout, 
  refreshToken, 
  clearError,
  selectAuth,
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError
} from '../store/authSlice';

/**
 *  Auth Hook
 * 
 *  Child Explanation:
 * "This is like a remote control for logging in and out.
 * It gives you buttons to press: login, logout, and check if someone is logged in."
 * 
 *  Technical Explanation:
 * "Custom hook that provides authentication state and functions."
 */
export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const auth = useSelector(selectAuth);
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const handleLogin = async (credentials, redirectTo = '/dashboard') => {
    try {
      const result = await dispatch(login(credentials)).unwrap();
      navigate(redirectTo);
      return result;
    } catch (error) {
      // Error is handled by the slice
      throw error;
    }
  };

   const handleRegister = async (userData, redirectTo = '/dashboard') => {
    try {
      const result = await dispatch(register(userData)).unwrap();
      navigate(redirectTo);
      return result;
    } catch (error) {
      throw error;
    }
  };

  const handleLogout = async (redirectTo = '/login') => {
    try {
      await dispatch(logout()).unwrap();
      navigate(redirectTo);
    } catch (error) {
      // Error is handled by the slice
      throw error;
    }
  };

  const handleRefreshToken = async () => {
    try {
      const result = await dispatch(refreshToken()).unwrap();
      return result;
    } catch (error) {
      // Error is handled by the slice
      throw error;
    }
  };

  const handleClearError = () => {
    dispatch(clearError());
  };

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister, 
    logout: handleLogout,
    refreshToken: handleRefreshToken,
    clearError: handleClearError,
  };
};