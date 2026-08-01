// FILE: frontend/src/store/authSlice.js

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/axiosConfig';

// Helper to get token from localStorage
const getToken = () => {
  const token = localStorage.getItem('accessToken');
  return token || null;
};

// Helper to get user from localStorage
const getUser = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch {
    return null;
  }
};

// ✅ Check if we're in demo mode
const isDemoMode = () => {
  // return import.meta.env.VITE_DEMO_MODE === 'true';
  return true;
};

/**
 * 🚀 Login Async Thunk (with Demo Mode)
 * 
 * 🧒 Child Explanation:
 * "This tries to log you in. If we're in demo mode, it pretends to log you in 
 * without actually talking to a real server. This lets you test the app."
 * 
 * 👨‍💻 Technical Explanation:
 * "Async thunk that makes a POST request to /api/auth/login with credentials. 
 * In demo mode, it simulates a successful login without making API calls."
 */
export const login = createAsyncThunk(
  'auth/login',
  async (credentials, { rejectWithValue }) => {
    // 🎯 DEMO MODE
    if (isDemoMode()) {
      console.log('🔐 Demo Mode: Simulating login for', credentials.email);
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      if (credentials.email && credentials.password && credentials.password.length >= 6) {
        const demoUser = {
          id: 'demo-user-123',
          name: credentials.email.split('@')[0] || 'Demo User',
          email: credentials.email,
          role: 'user',
          plan: 'free',
        };
        const demoToken = 'demo-jwt-token-12345';
        
        localStorage.setItem('accessToken', demoToken);
        localStorage.setItem('user', JSON.stringify(demoUser));
        
        return { token: demoToken, user: demoUser };
      } else {
        return rejectWithValue('Invalid credentials. Please check your email and password.');
      }
    }
    
    // 🔒 REAL MODE
    try {
      const response = await api.post('/auth/login', credentials);
      const { token, user } = response.data;
      
      localStorage.setItem('accessToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { token, user };
    } catch (error) {
      if (error.response) {
        return rejectWithValue(error.response.data.message || 'Login failed');
      }
      return rejectWithValue('Network error. Please try again.');
    }
  }
);

/**
 * 🚀 Register Async Thunk (with Demo Mode)
 * 
 * 🧒 Child Explanation:
 * "This sends a message to the backend saying 'I want to join!'
 * If the backend says yes, it creates a new account and logs you in."
 * 
 * 👨‍💻 Technical Explanation:
 * "Async thunk that makes a POST request to /api/auth/register with user data."
 */
export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    // 🎯 DEMO MODE: Simulate registration
    if (isDemoMode()) {
      console.log('🔐 Demo Mode: Simulating registration for', userData.email);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check if email already exists (simulate duplicate check)
      const existingUsers = JSON.parse(localStorage.getItem('demoUsers') || '[]');
      if (existingUsers.some(u => u.email === userData.email)) {
        return rejectWithValue('This email is already registered. Please use a different email or login.');
      }
      
      // Create new user
      const newUser = {
        id: 'demo-user-' + Date.now(),
        name: userData.name,
        email: userData.email,
        role: 'user',
        plan: 'free',
        createdAt: new Date().toISOString(),
      };
      
      // Save to demo users list
      existingUsers.push(newUser);
      localStorage.setItem('demoUsers', JSON.stringify(existingUsers));
      
      const demoToken = 'demo-jwt-token-' + Date.now();
      
      // Save to localStorage
      localStorage.setItem('accessToken', demoToken);
      localStorage.setItem('user', JSON.stringify(newUser));
      
      return { token: demoToken, user: newUser };
    }
    
    // 🔒 REAL MODE: Call actual API
    try {
      const response = await api.post('/auth/register', userData);
      const { token, user } = response.data;
      
      localStorage.setItem('accessToken', token);
      localStorage.setItem('user', JSON.stringify(user));
      
      return { token, user };
    } catch (error) {
      if (error.response) {
        return rejectWithValue(error.response.data.message || 'Registration failed');
      }
      return rejectWithValue('Network error. Please try again.');
    }
  }
);

/**
 * 🚀 Forgot Password Async Thunk (with Demo Mode)
 * 
 * 🧒 Child Explanation:
 * "This sends a reset email request when you forget your secret password."
 * 
 * 👨‍💻 Technical Explanation:
 * "Async thunk that makes a POST request to /api/auth/forgot-password with an email."
 */
export const forgotPassword = createAsyncThunk(
  'auth/forgotPassword',
  async (email, { rejectWithValue }) => {
    // 🎯 DEMO MODE: Simulate sending reset email
    if (isDemoMode()) {
      console.log('🔐 Demo Mode: Simulating password reset for', email);
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Check if email exists in demo users
      const existingUsers = JSON.parse(localStorage.getItem('demoUsers') || '[]');
      const userExists = existingUsers.some(u => u.email === email);
      
      if (!userExists) {
        // In demo mode, show success anyway to prevent email enumeration
        console.log('🔐 Demo Mode: Email not found, but showing success for security');
      }
      
      // Always return success in demo mode
      return { message: 'Password reset link sent to your email' };
    }
    
    // 🔒 REAL MODE: Call actual API
    try {
      const response = await api.post('/auth/forgot-password', { email });
      return response.data;
    } catch (error) {
      if (error.response) {
        return rejectWithValue('If an account exists with this email, a reset link will be sent.');
      }
      return rejectWithValue('Network error. Please try again.');
    }
  }
);

/**
 * 🚀 Logout Async Thunk
 * 
 * 🧒 Child Explanation:
 * "This forgets who's logged in and clears their information."
 * 
 * 👨‍💻 Technical Explanation:
 * "Clears authentication state and removes tokens from localStorage."
 */
export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      // Only call API if NOT in demo mode
      if (!isDemoMode()) {
        try {
          await api.post('/auth/logout');
        } catch (apiError) {
          console.log('Logout API call failed, but clearing local session anyway');
        }
      }
      
      // ALWAYS clear localStorage
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      localStorage.removeItem('refreshToken');
      
      return null;
    } catch (error) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      localStorage.removeItem('refreshToken');
      
      return rejectWithValue(error.response?.data?.message || 'Logout failed');
    }
  }
);

/**
 * 🚀 Refresh Token Async Thunk
 * 
 * 🧒 Child Explanation:
 * "This gets a new pass if the old one expires."
 * 
 * 👨‍💻 Technical Explanation:
 * "Refreshes the JWT token when it expires."
 */
export const refreshToken = createAsyncThunk(
  'auth/refreshToken',
  async (_, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        const demoToken = 'demo-jwt-token-refreshed-' + Date.now();
        localStorage.setItem('accessToken', demoToken);
        return { token: demoToken };
      }

      const refreshToken = localStorage.getItem('refreshToken');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      
      const response = await api.post('/auth/refresh', { refreshToken });
      const { token } = response.data;
      
      localStorage.setItem('accessToken', token);
      return { token };
    } catch (error) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      localStorage.removeItem('user');
      return rejectWithValue(error.response?.data?.message || 'Session expired');
    }
  }
);

/**
 * 📦 Auth Slice
 */
const authSlice = createSlice({
  name: 'auth',
  initialState: {
    user: getUser(),
    token: getToken(),
    isAuthenticated: !!getToken(),
    isLoading: false,
    error: null,
    isDemoMode: isDemoMode(),
  },
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    setUser: (state, action) => {
      state.user = action.payload.user;
      state.token = action.payload.token;
      state.isAuthenticated = true;
      localStorage.setItem('accessToken', action.payload.token);
      localStorage.setItem('user', JSON.stringify(action.payload.user));
    },
  },
  extraReducers: (builder) => {
    builder
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.error = action.payload || 'Login failed';
      })
      // Register
      .addCase(register.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = true;
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.error = null;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.error = action.payload || 'Registration failed';
      })
      // Forgot Password
      .addCase(forgotPassword.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(forgotPassword.fulfilled, (state) => {
        state.isLoading = false;
        state.error = null;
      })
      .addCase(forgotPassword.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to send password reset email';
      })
      // Logout
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload || 'Logout failed';
      })
      // Refresh Token
      .addCase(refreshToken.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(refreshToken.fulfilled, (state, action) => {
        state.isLoading = false;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.error = null;
      })
      .addCase(refreshToken.rejected, (state, action) => {
        state.isLoading = false;
        state.isAuthenticated = false;
        state.user = null;
        state.token = null;
        state.error = action.payload || 'Session expired';
      });
  },
});

// Export actions
export const { clearError, setUser } = authSlice.actions;

// Export selectors
export const selectAuth = (state) => state.auth;
export const selectUser = (state) => state.auth.user;
export const selectIsAuthenticated = (state) => state.auth.isAuthenticated;
export const selectAuthLoading = (state) => state.auth.isLoading;
export const selectAuthError = (state) => state.auth.error;
export const selectIsDemoMode = (state) => state.auth.isDemoMode;

export default authSlice.reducer;