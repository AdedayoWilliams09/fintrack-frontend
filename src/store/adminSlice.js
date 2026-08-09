// FILE: frontend/src/store/adminSlice.js
// UPDATED - With user management AND settings functionality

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

// 🆕 Mock Users Data
const MOCK_USERS = [
  { id: '1', name: 'John Doe', email: 'john@example.com', role: 'user', status: 'active', createdAt: '2024-01-15T10:00:00Z' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', role: 'admin', status: 'active', createdAt: '2024-01-14T15:30:00Z' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', role: 'user', status: 'inactive', createdAt: '2024-01-13T08:45:00Z' },
  { id: '4', name: 'Alice Brown', email: 'alice@example.com', role: 'user', status: 'active', createdAt: '2024-01-12T12:20:00Z' },
  { id: '5', name: 'Charlie Wilson', email: 'charlie@example.com', role: 'moderator', status: 'active', createdAt: '2024-01-11T09:15:00Z' },
  { id: '6', name: 'Emma Davis', email: 'emma@example.com', role: 'user', status: 'pending', createdAt: '2024-01-10T14:00:00Z' },
  { id: '7', name: 'Frank Miller', email: 'frank@example.com', role: 'user', status: 'suspended', createdAt: '2024-01-09T11:30:00Z' },
  { id: '8', name: 'Grace Lee', email: 'grace@example.com', role: 'moderator', status: 'active', createdAt: '2024-01-08T16:45:00Z' },
  { id: '9', name: 'Henry Taylor', email: 'henry@example.com', role: 'user', status: 'active', createdAt: '2024-01-07T09:00:00Z' },
  { id: '10', name: 'Ivy Anderson', email: 'ivy@example.com', role: 'user', status: 'inactive', createdAt: '2024-01-06T13:15:00Z' },
];

// 🆕 Mock Settings Data
const MOCK_SETTINGS = {
  siteName: 'FinTrack',
  defaultCurrency: 'USD',
  supportEmail: 'support@fintrack.com',
  enableRegistration: true,
  enableEmailNotifications: true,
  enableBudgetAlerts: true,
  enableSavingsGoals: true,
  enableReports: true,
  maintenanceMode: false,
};

// ============================================
//  ASYNC THUNKS
// ============================================

// Fetch admin stats
export const fetchAdminStats = createAsyncThunk(
  'admin/fetchStats',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      return MOCK_STATS;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch stats');
    }
  }
);

// Fetch user activity
export const fetchUserActivity = createAsyncThunk(
  'admin/fetchActivity',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      return MOCK_ACTIVITY;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch activity');
    }
  }
);

// 🆕 Fetch all users with filtering and pagination
export const fetchUsers = createAsyncThunk(
  'admin/fetchUsers',
  async (params = {}, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Start with all users
      let filteredUsers = [...MOCK_USERS];
      
      // Apply search filter (name or email)
      if (params.search) {
        const search = params.search.toLowerCase();
        filteredUsers = filteredUsers.filter(u => 
          u.name.toLowerCase().includes(search) || 
          u.email.toLowerCase().includes(search)
        );
      }
      
      // Apply role filter
      if (params.role) {
        filteredUsers = filteredUsers.filter(u => u.role === params.role);
      }
      
      // Apply status filter
      if (params.status) {
        filteredUsers = filteredUsers.filter(u => u.status === params.status);
      }
      
      // Sort
      const sortBy = params.sortBy || 'createdAt';
      const sortOrder = params.sortOrder || 'desc';
      filteredUsers.sort((a, b) => {
        const aVal = a[sortBy] || '';
        const bVal = b[sortBy] || '';
        return sortOrder === 'desc' 
          ? bVal.localeCompare(aVal)
          : aVal.localeCompare(bVal);
      });
      
      // Paginate
      const page = params.page || 1;
      const limit = params.limit || 10;
      const start = (page - 1) * limit;
      const end = start + limit;
      const paginatedUsers = filteredUsers.slice(start, end);
      
      return {
        users: paginatedUsers,
        totalUsers: filteredUsers.length,
        page,
        limit,
      };
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch users');
    }
  }
);

// 🆕 Update user role
export const updateUserRole = createAsyncThunk(
  'admin/updateUserRole',
  async ({ userId, role }, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const userIndex = MOCK_USERS.findIndex(u => u.id === userId);
      if (userIndex === -1) {
        throw new Error('User not found');
      }
      
      MOCK_USERS[userIndex].role = role;
      
      return { userId, role, user: MOCK_USERS[userIndex] };
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update user role');
    }
  }
);

// 🆕 Delete user
export const deleteUser = createAsyncThunk(
  'admin/deleteUser',
  async (userId, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      
      const userIndex = MOCK_USERS.findIndex(u => u.id === userId);
      if (userIndex === -1) {
        throw new Error('User not found');
      }
      
      const deletedUser = MOCK_USERS.splice(userIndex, 1)[0];
      
      return { userId, user: deletedUser };
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to delete user');
    }
  }
);

// 🆕 Fetch settings
export const fetchSettings = createAsyncThunk(
  'admin/fetchSettings',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 600));
      
      // Get from localStorage or use mock
      const savedSettings = localStorage.getItem('platformSettings');
      if (savedSettings) {
        return JSON.parse(savedSettings);
      }
      
      return MOCK_SETTINGS;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to fetch settings');
    }
  }
);

// 🆕 Update settings
export const updateSettings = createAsyncThunk(
  'admin/updateSettings',
  async (settingsData, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Save to localStorage
      localStorage.setItem('platformSettings', JSON.stringify(settingsData));
      
      return settingsData;
    } catch (error) {
      return rejectWithValue(error.message || 'Failed to update settings');
    }
  }
);

// ============================================
//  SLICE
// ============================================

const initialState = {
  stats: null,
  activity: null,
  users: [],
  totalUsers: 0,
  settings: null, // 🆕 Added settings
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
      state.users = [];
      state.totalUsers = 0;
      state.settings = null;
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
      })
      
      // 🆕 Fetch users
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload.users;
        state.totalUsers = action.payload.totalUsers;
        state.error = null;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch users';
      })
      
      // 🆕 Update user role
      .addCase(updateUserRole.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateUserRole.fulfilled, (state, action) => {
        state.loading = false;
        const { userId, user } = action.payload;
        const index = state.users.findIndex(u => u.id === userId);
        if (index !== -1) {
          state.users[index] = user;
        }
        state.error = null;
      })
      .addCase(updateUserRole.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update user role';
      })
      
      // 🆕 Delete user
      .addCase(deleteUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteUser.fulfilled, (state, action) => {
        state.loading = false;
        state.users = state.users.filter(u => u.id !== action.payload.userId);
        state.totalUsers = state.totalUsers - 1;
        state.error = null;
      })
      .addCase(deleteUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to delete user';
      })
      
      // 🆕 Fetch settings
      .addCase(fetchSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.settings = action.payload;
        state.error = null;
      })
      .addCase(fetchSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch settings';
      })
      
      // 🆕 Update settings
      .addCase(updateSettings.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateSettings.fulfilled, (state, action) => {
        state.loading = false;
        state.settings = action.payload;
        state.error = null;
      })
      .addCase(updateSettings.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to update settings';
      });
  },
});

export const { clearAdminState } = adminSlice.actions;
export default adminSlice.reducer;