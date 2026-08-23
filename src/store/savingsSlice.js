// FILE: frontend/src/store/savingsSlice.js
// COMPLETE FIXED - Proper loading state handling

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// ✅ Get current user ID
const getUserId = () => {
  try {
    const user = localStorage.getItem('user');
    if (user) {
      const parsed = JSON.parse(user);
      return parsed.id || parsed._id || 'anonymous';
    }
  } catch (e) {
    console.error('Error getting user ID:', e);
  }
  return 'anonymous';
};

// ✅ Get user-specific storage key
const getStorageKey = (key) => {
  const userId = getUserId();
  return `${key}_${userId}`;
};

// ✅ Load savings for current user
const loadInitialSavings = () => {
  const storageKey = getStorageKey('savings');
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [];
    }
  }
  return [];
};

const getLocalSavings = () => {
  const storageKey = getStorageKey('savings');
  const stored = localStorage.getItem(storageKey);
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [];
    }
  }
  return [];
};

const saveLocalSavings = (savings) => {
  const storageKey = getStorageKey('savings');
  localStorage.setItem(storageKey, JSON.stringify(savings));
};

const isDemoMode = () => {
  return import.meta.env.VITE_DEMO_MODE === 'true' || true;
};

// ✅ FIXED: Async thunks with proper error handling
export const fetchSavings = createAsyncThunk(
  'savings/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 500)); // Slight delay for UX
        const savings = getLocalSavings();
        return { savings: savings || [] };
      }
      // Real API call
      const response = await api.get('/savings');
      return { savings: response.data || [] };
    } catch (error) {
      console.error('Fetch savings error:', error);
      return rejectWithValue(error.message || 'Failed to fetch savings goals');
    }
  }
);

export const addSavings = createAsyncThunk(
  'savings/add',
  async (savingsData, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const savings = getLocalSavings();
        const newGoal = {
          id: Date.now(),
          ...savingsData,
          saved: 0,
          createdAt: new Date().toISOString(),
        };
        const updated = [...savings, newGoal];
        saveLocalSavings(updated);
        return { saving: newGoal };
      }
      const response = await api.post('/savings', savingsData);
      return { saving: response.data };
    } catch (error) {
      console.error('Add savings error:', error);
      return rejectWithValue(error.message || 'Failed to add savings goal');
    }
  }
);

export const updateSavings = createAsyncThunk(
  'savings/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const savings = getLocalSavings();
        const index = savings.findIndex(s => s.id === id);
        if (index === -1) {
          return rejectWithValue('Savings goal not found');
        }
        const updated = [...savings];
        updated[index] = { ...updated[index], ...data };
        saveLocalSavings(updated);
        return { saving: updated[index] };
      }
      const response = await api.put(`/savings/${id}`, data);
      return { saving: response.data };
    } catch (error) {
      console.error('Update savings error:', error);
      return rejectWithValue(error.message || 'Failed to update savings goal');
    }
  }
);

export const deleteSavings = createAsyncThunk(
  'savings/delete',
  async (id, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const savings = getLocalSavings();
        const filtered = savings.filter(s => s.id !== id);
        saveLocalSavings(filtered);
        return { id };
      }
      await api.delete(`/savings/${id}`);
      return { id };
    } catch (error) {
      console.error('Delete savings error:', error);
      return rejectWithValue(error.message || 'Failed to delete savings goal');
    }
  }
);

export const contributeToSavings = createAsyncThunk(
  'savings/contribute',
  async ({ id, amount }, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const savings = getLocalSavings();
        const index = savings.findIndex(s => s.id === id);
        if (index === -1) {
          return rejectWithValue('Savings goal not found');
        }
        const updated = [...savings];
        updated[index].saved = (updated[index].saved || 0) + amount;
        saveLocalSavings(updated);
        return { saving: updated[index] };
      }
      const response = await api.post(`/savings/${id}/contribute`, { amount });
      return { saving: response.data };
    } catch (error) {
      console.error('Contribute to savings error:', error);
      return rejectWithValue(error.message || 'Failed to contribute to savings');
    }
  }
);

const initialState = {
  items: loadInitialSavings(),
  isLoading: false,
  error: null,
  selectedGoal: null,
};

const savingsSlice = createSlice({
  name: 'savings',
  initialState,
  reducers: {
    setSelectedGoal: (state, action) => {
      state.selectedGoal = action.payload;
    },
    clearSelectedGoal: (state) => {
      state.selectedGoal = null;
    },
    clearSavings: (state) => {
      state.items = [];
      state.selectedGoal = null;
      state.error = null;
    },
    // ✅ Reset loading state
    resetSavingsLoading: (state) => {
      state.isLoading = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchSavings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSavings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.savings || [];
        state.error = null;
      })
      .addCase(fetchSavings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to fetch savings goals';
        state.items = [];
      })
      // Add
      .addCase(addSavings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(addSavings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = [...state.items, action.payload.saving];
        state.error = null;
      })
      .addCase(addSavings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to add savings goal';
      })
      // Update
      .addCase(updateSavings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(updateSavings.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.items.findIndex(s => s.id === action.payload.saving.id);
        if (index !== -1) {
          state.items[index] = action.payload.saving;
        }
        state.error = null;
      })
      .addCase(updateSavings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to update savings goal';
      })
      // Delete
      .addCase(deleteSavings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(deleteSavings.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = state.items.filter(s => s.id !== action.payload.id);
        state.error = null;
      })
      .addCase(deleteSavings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to delete savings goal';
      })
      // Contribute
      .addCase(contributeToSavings.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(contributeToSavings.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.items.findIndex(s => s.id === action.payload.saving.id);
        if (index !== -1) {
          state.items[index] = action.payload.saving;
        }
        state.error = null;
      })
      .addCase(contributeToSavings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to contribute to savings';
      });
  },
});

export const { 
  setSelectedGoal, 
  clearSelectedGoal, 
  clearSavings,
  resetSavingsLoading 
} = savingsSlice.actions;

export const selectSavings = (state) => state.savings.items;
export const selectSavingsLoading = (state) => state.savings.isLoading;
export const selectSavingsError = (state) => state.savings.error;
export const selectSelectedGoal = (state) => state.savings.selectedGoal;

export default savingsSlice.reducer;