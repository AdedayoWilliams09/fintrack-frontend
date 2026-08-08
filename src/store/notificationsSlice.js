// FILE: frontend/src/store/notificationsSlice.js
// CREATED: New file

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Demo notifications data
const demoNotifications = [
  {
    id: 1,
    type: 'budget',
    title: 'Budget Alert',
    message: 'You have used 85% of your Food budget this month.',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 30).toISOString(), // 30 minutes ago
    link: '/budget',
  },
  {
    id: 2,
    type: 'transaction',
    title: 'Transaction Added',
    message: 'You added a new expense: Grocery Shopping - $125.50',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(), // 2 hours ago
    link: '/transactions',
  },
  {
    id: 3,
    type: 'savings',
    title: 'Savings Milestone! 🎉',
    message: 'Congratulations! You have reached 50% of your Emergency Fund goal.',
    read: false,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 5).toISOString(), // 5 hours ago
    link: '/savings',
  },
  {
    id: 4,
    type: 'system',
    title: 'Account Update',
    message: 'Your profile has been successfully updated.',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(), // 1 day ago
    link: '/profile',
  },
  {
    id: 5,
    type: 'budget',
    title: 'Budget Alert',
    message: 'You have exceeded your Entertainment budget by $15.00.',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48).toISOString(), // 2 days ago
    link: '/budget',
  },
  {
    id: 6,
    type: 'savings',
    title: 'Savings Update',
    message: 'You added $500 to your Vacation savings goal.',
    read: true,
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 72).toISOString(), // 3 days ago
    link: '/savings',
  },
];

// Helper functions for localStorage
const getLocalNotifications = () => {
  const stored = localStorage.getItem('notifications');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return demoNotifications;
    }
  }
  localStorage.setItem('notifications', JSON.stringify(demoNotifications));
  return demoNotifications;
};

const saveLocalNotifications = (notifications) => {
  localStorage.setItem('notifications', JSON.stringify(notifications));
};

// Async thunks
export const fetchNotifications = createAsyncThunk(
  'notifications/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const notifications = getLocalNotifications();
      return { notifications };
    } catch (error) {
      return rejectWithValue('Failed to fetch notifications');
    }
  }
);

export const markAsRead = createAsyncThunk(
  'notifications/markAsRead',
  async (id, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const notifications = getLocalNotifications();
      const updated = notifications.map(n => 
        n.id === id ? { ...n, read: true } : n
      );
      saveLocalNotifications(updated);
      return { id };
    } catch (error) {
      return rejectWithValue('Failed to mark notification as read');
    }
  }
);

export const markAllAsRead = createAsyncThunk(
  'notifications/markAllAsRead',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const notifications = getLocalNotifications();
      const updated = notifications.map(n => ({ ...n, read: true }));
      saveLocalNotifications(updated);
      return { notifications: updated };
    } catch (error) {
      return rejectWithValue('Failed to mark all as read');
    }
  }
);

export const deleteNotification = createAsyncThunk(
  'notifications/delete',
  async (id, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      const notifications = getLocalNotifications();
      const updated = notifications.filter(n => n.id !== id);
      saveLocalNotifications(updated);
      return { id };
    } catch (error) {
      return rejectWithValue('Failed to delete notification');
    }
  }
);

export const clearAllNotifications = createAsyncThunk(
  'notifications/clearAll',
  async (_, { rejectWithValue }) => {
    try {
      await new Promise(resolve => setTimeout(resolve, 300));
      saveLocalNotifications([]);
      return { notifications: [] };
    } catch (error) {
      return rejectWithValue('Failed to clear notifications');
    }
  }
);

const initialState = {
  items: [],
  unreadCount: 0,
  isLoading: false,
  error: null,
};

const notificationsSlice = createSlice({
  name: 'notifications',
  initialState,
  reducers: {
    addNotification: (state, action) => {
      state.items = [action.payload, ...state.items];
      if (!action.payload.read) {
        state.unreadCount += 1;
      }
      saveLocalNotifications(state.items);
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchNotifications.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchNotifications.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.notifications;
        state.unreadCount = action.payload.notifications.filter(n => !n.read).length;
      })
      .addCase(fetchNotifications.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to fetch notifications';
      })
      // Mark as read
      .addCase(markAsRead.fulfilled, (state, action) => {
        const notification = state.items.find(n => n.id === action.payload.id);
        if (notification && !notification.read) {
          notification.read = true;
          state.unreadCount -= 1;
          saveLocalNotifications(state.items);
        }
      })
      // Mark all as read
      .addCase(markAllAsRead.fulfilled, (state) => {
        state.items = state.items.map(n => ({ ...n, read: true }));
        state.unreadCount = 0;
        saveLocalNotifications(state.items);
      })
      // Delete
      .addCase(deleteNotification.fulfilled, (state, action) => {
        const deleted = state.items.find(n => n.id === action.payload.id);
        if (deleted && !deleted.read) {
          state.unreadCount -= 1;
        }
        state.items = state.items.filter(n => n.id !== action.payload.id);
        saveLocalNotifications(state.items);
      })
      // Clear all
      .addCase(clearAllNotifications.fulfilled, (state) => {
        state.items = [];
        state.unreadCount = 0;
        saveLocalNotifications([]);
      });
  },
});

export const { addNotification } = notificationsSlice.actions;

export const selectNotifications = (state) => state.notifications.items;
export const selectUnreadCount = (state) => state.notifications.unreadCount;
export const selectIsLoading = (state) => state.notifications.isLoading;
export const selectError = (state) => state.notifications.error;

export default notificationsSlice.reducer;