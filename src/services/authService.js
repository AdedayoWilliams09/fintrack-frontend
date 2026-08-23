// FILE: frontend/src/services/authService.js


import api from '../utils/axiosConfig';

/**
 * Authentication Service
 * 
 * Child Explanation:
 * "This is like a receptionist who handles all the check-in and check-out processes."
 * 
 * Technical Explanation:
 * "Encapsulates all authentication-related API calls with proper error handling."
 */

/**
 * Register a new user
 */
export const registerUser = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    if (response.data.success) {
      const { user, accessToken, refreshToken } = response.data.data;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify(user));
      return { success: true, user, token: accessToken };
    }
    return response.data;
  } catch (error) {
    console.error('Register error:', error);
    return {
      success: false,
      message: error.message || 'Registration failed'
    };
  }
};

/**
 * Login user
 */
export const loginUser = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    if (response.data.success) {
      const { user, accessToken, refreshToken } = response.data.data;
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('user', JSON.stringify(user));
      return { success: true, user, token: accessToken };
    }
    return response.data;
  } catch (error) {
    console.error('Login error:', error);
    return {
      success: false,
      message: error.message || 'Login failed'
    };
  }
};

/**
 * Get current user
 */
export const getCurrentUser = async () => {
  try {
    const response = await api.get('/auth/me');
    if (response.data.success) {
      const user = response.data.data.user;
      localStorage.setItem('user', JSON.stringify(user));
      return { success: true, user };
    }
    return response.data;
  } catch (error) {
    console.error('Get user error:', error);
    return {
      success: false,
      message: error.message || 'Failed to get user'
    };
  }
};

/**
 * Update user profile
 */
export const updateUserProfile = async (userData) => {
  try {
    const response = await api.put('/auth/profile', userData);
    if (response.data.success) {
      const user = response.data.data.user;
      localStorage.setItem('user', JSON.stringify(user));
      return { success: true, user };
    }
    return response.data;
  } catch (error) {
    console.error('Update profile error:', error);
    return {
      success: false,
      message: error.message || 'Failed to update profile'
    };
  }
};

/**
 * Verify email
 */
export const verifyEmail = async (token) => {
  try {
    const response = await api.get(`/auth/verify-email/${token}`);
    return response.data;
  } catch (error) {
    console.error('Verify email error:', error);
    return {
      success: false,
      message: error.message || 'Verification failed'
    };
  }
};

/**
 * Forgot password
 */
export const forgotPassword = async (email) => {
  try {
    const response = await api.post('/auth/forgot-password', { email });
    return response.data;
  } catch (error) {
    console.error('Forgot password error:', error);
    return {
      success: false,
      message: error.message || 'Request failed'
    };
  }
};

/**
 * Reset password
 */
export const resetPassword = async (token, password, confirmPassword) => {
  try {
    const response = await api.post(`/auth/reset-password/${token}`, { password, confirmPassword });
    return response.data;
  } catch (error) {
    console.error('Reset password error:', error);
    return {
      success: false,
      message: error.message || 'Password reset failed'
    };
  }
};

/**
 * Logout user
 */
export const logoutUser = () => {
  localStorage.removeItem('accessToken');
  localStorage.removeItem('refreshToken');
  localStorage.removeItem('user');
  return { success: true };
};

/**
 * Check if user is authenticated
 */
export const isAuthenticated = () => {
  const token = localStorage.getItem('accessToken');
  return !!token;
};

/**
 * Get stored user
 */
export const getStoredUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};