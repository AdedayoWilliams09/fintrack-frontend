// FILE: frontend/src/hooks/useAuth.js

import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import {
  login,
  register,
  forgotPassword,
  resetPassword,
  verifyEmail,
  logout,
  refreshToken,
  clearError,
  selectAuth,
  selectUser,
  selectIsAuthenticated,
  selectAuthLoading,
  selectAuthError,
} from "../store/authSlice";

/**
 * 🔐 Auth Hook
 *
 * 🧒 Child Explanation:
 * "This is like a remote control for logging in, registering, resetting passwords, and logging out.
 * It gives you easy buttons to press in your components."
 *
 * 👨‍💻 Technical Explanation:
 * "Custom hook that provides authentication state and async action dispatcher functions."
 */
export const useAuth = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const auth = useSelector(selectAuth);
  const user = useSelector(selectUser);
  const isAuthenticated = useSelector(selectIsAuthenticated);
  const isLoading = useSelector(selectAuthLoading);
  const error = useSelector(selectAuthError);

  const handleLogin = async (credentials, redirectTo = "/dashboard") => {
    try {
      const result = await dispatch(login(credentials)).unwrap();
      navigate(redirectTo);
      return result;
    } catch (error) {
      throw error;
    }
  };

  const handleRegister = async (userData, redirectTo = "/dashboard") => {
    try {
      const result = await dispatch(register(userData)).unwrap();
      navigate(redirectTo);
      return result;
    } catch (error) {
      throw error;
    }
  };

  const handleForgotPassword = async (email) => {
    try {
      const result = await dispatch(forgotPassword(email)).unwrap();
      return result;
    } catch (error) {
      throw error;
    }
  };

  const handleResetPassword = async ({ token, password }) => {
    try {
      const result = await dispatch(
        resetPassword({ token, password }),
      ).unwrap();
      return result;
    } catch (error) {
      throw error;
    }
  };

   const handleVerifyEmail = async (token) => {
    try {
      const result = await dispatch(verifyEmail(token)).unwrap();
      return result;
    } catch (error) {
      throw error;
    }
  };

  const handleLogout = async (redirectTo = "/login") => {
    try {
      await dispatch(logout()).unwrap();
      navigate(redirectTo);
    } catch (error) {
      throw error;
    }
  };

  const handleRefreshToken = async () => {
    try {
      const result = await dispatch(refreshToken()).unwrap();
      return result;
    } catch (error) {
      throw error;
    }
  };

  const handleClearError = () => {
    dispatch(clearError());
  };

  return {
    auth,
    user,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    forgotPassword: handleForgotPassword,
    resetPassword: handleResetPassword,
    verifyEmail: handleVerifyEmail,
    logout: handleLogout,
    refreshToken: handleRefreshToken,
    clearError: handleClearError,
  };
};

export default useAuth;
