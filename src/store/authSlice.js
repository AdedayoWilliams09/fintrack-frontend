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

// 🚀 Login Thunk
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

// 🚀 Logout Thunk - FIXED
export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      // Only call API if NOT in demo mode
      if (!isDemoMode()) {
        try {
          await api.post('/auth/logout');
        } catch (apiError) {
          // If API call fails, still clear localStorage
          console.log('Logout API call failed, but clearing local session anyway');
        }
      }
      
      // ALWAYS clear localStorage
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      localStorage.removeItem('refreshToken');
      
      return null;
    } catch (error) {
      // Even if everything fails, clear localStorage
      localStorage.removeItem('accessToken');
      localStorage.removeItem('user');
      localStorage.removeItem('refreshToken');
      
      return rejectWithValue(error.response?.data?.message || 'Logout failed');
    }
  }
);

// 🚀 Refresh Token Thunk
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

// 📦 Auth Slice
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