// FILE: frontend/src/store/adminSlice.js
// COMPLETE - With mock data for testing

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { adminService } from '../services/adminService';

// Mock data for when backend is not ready
const MOCK_STATS = {
  totalUsers: 15420,
  totalTransactions: 87654,
  monthlyRevenue: 45230,
  activeUsers: 8920,
};

const MOCK_ACTIVITY = {
  users: [
    { id: 1, name: 'John Doe', email: 'john@example.com', joined: '2 hours ago', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', joined: '5 hours ago', status: 'active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', joined: '1 day ago', status: 'inactive' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', joined: '2 days ago', status: 'active' },
    { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', joined: '3 days ago', status: 'active' },
  ],
  transactions: [
    { id: 1, user: 'John Doe', amount: '$50.00', type: 'Deposit', status: 'completed', date: '2 hours ago' },
    { id: 2, user: 'Jane Smith', amount: '$120.00', type: 'Withdrawal', status: 'pending', date: '4 hours ago' },
    { id: 3, user: 'Bob Johnson', amount: '$75.00', type: 'Transfer', status: 'completed', date: '1 day ago' },
    { id: 4, user: 'Alice Brown', amount: '$200.00', type: 'Deposit', status: 'completed', date: '2 days ago' },
  ],
};

// Async thunk for fetching admin stats
export const fetchAdminStats = createAsyncThunk(
  'admin/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      // If you have backend, uncomment this:
      // const response = await adminService.getStats();
      // return response.data;
      
      // Mock data for testing
      await new Promise(resolve => setTimeout(resolve, 800));
      return MOCK_STATS;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch stats');
    }
  }
);

// Async thunk for fetching user activity
export const fetchUserActivity = createAsyncThunk(
  'admin/fetchActivity',
  async (_, { rejectWithValue }) => {
    try {
      // If you have backend, uncomment this:
      // const response = await adminService.getActivity();
      // return response.data;
      
      // Mock data for testing
      await new Promise(resolve => setTimeout(resolve, 600));
      return MOCK_ACTIVITY;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch activity');
    }
  }
);

const initialState = {
  stats: null,
  activity: null,
  loading: false,
  error: null,
};

const adminSlice = createSlice({
  name: 'admin',
  initialState,
  reducers: {
    clearAdminState: (state) => {
      state.stats = null;
      state.activity = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch stats
      .addCase(fetchAdminStats.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAdminStats.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload;
        state.error = null;
      })
      .addCase(fetchAdminStats.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch stats';
      })
      // Fetch activity
      .addCase(fetchUserActivity.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserActivity.fulfilled, (state, action) => {
        state.loading = false;
        state.activity = action.payload;
        state.error = null;
      })
      .addCase(fetchUserActivity.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch activity';
      });
  },
});

export const { clearAdminState } = adminSlice.actions;
export default adminSlice.reducer;