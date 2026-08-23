// FILE: frontend/src/store/budgetSlice.js
// FIXED - Stores data per user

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

// ✅ Load budgets for current user
const loadInitialBudgets = () => {
  const storageKey = getStorageKey('budgets');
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

const getLocalBudgets = () => {
  const storageKey = getStorageKey('budgets');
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

const saveLocalBudgets = (budgets) => {
  const storageKey = getStorageKey('budgets');
  localStorage.setItem(storageKey, JSON.stringify(budgets));
};

const isDemoMode = () => {
  return import.meta.env.VITE_DEMO_MODE === 'true' || true;
};

// Async thunks
export const fetchBudgets = createAsyncThunk(
  'budgets/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const budgets = getLocalBudgets();
        return { budgets };
      }
      return { budgets: getLocalBudgets() };
    } catch (error) {
      return rejectWithValue('Failed to fetch budgets');
    }
  }
);

export const addBudget = createAsyncThunk(
  'budgets/add',
  async (budgetData, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const budgets = getLocalBudgets();
        const newBudget = {
          id: Date.now(),
          ...budgetData,
          spent: 0,
        };
        const updated = [...budgets, newBudget];
        saveLocalBudgets(updated);
        return { budget: newBudget };
      }
      return { budget: { ...budgetData, id: Date.now(), spent: 0 } };
    } catch (error) {
      return rejectWithValue('Failed to add budget');
    }
  }
);

export const updateBudget = createAsyncThunk(
  'budgets/update',
  async ({ id, data }, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const budgets = getLocalBudgets();
        const index = budgets.findIndex(b => b.id === id);
        if (index === -1) {
          return rejectWithValue('Budget not found');
        }
        const updated = [...budgets];
        updated[index] = { ...updated[index], ...data };
        saveLocalBudgets(updated);
        return { budget: updated[index] };
      }
      return { budget: { ...data, id } };
    } catch (error) {
      return rejectWithValue('Failed to update budget');
    }
  }
);

export const deleteBudget = createAsyncThunk(
  'budgets/delete',
  async (id, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 500));
        const budgets = getLocalBudgets();
        const filtered = budgets.filter(b => b.id !== id);
        saveLocalBudgets(filtered);
        return { id };
      }
      return { id };
    } catch (error) {
      return rejectWithValue('Failed to delete budget');
    }
  }
);

const initialState = {
  items: loadInitialBudgets(),
  isLoading: false,
  error: null,
  selectedBudget: null,
};

const budgetSlice = createSlice({
  name: 'budgets',
  initialState,
  reducers: {
    setSelectedBudget: (state, action) => {
      state.selectedBudget = action.payload;
    },
    clearSelectedBudget: (state) => {
      state.selectedBudget = null;
    },
    // ✅ Clear budgets for current user (on logout)
    clearBudgets: (state) => {
      state.items = [];
      state.selectedBudget = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchBudgets.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchBudgets.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.budgets;
      })
      .addCase(fetchBudgets.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to fetch budgets';
      })
      .addCase(addBudget.fulfilled, (state, action) => {
        state.items.push(action.payload.budget);
      })
      .addCase(updateBudget.fulfilled, (state, action) => {
        const index = state.items.findIndex(b => b.id === action.payload.budget.id);
        if (index !== -1) {
          state.items[index] = action.payload.budget;
        }
      })
      .addCase(deleteBudget.fulfilled, (state, action) => {
        state.items = state.items.filter(b => b.id !== action.payload.id);
      });
  },
});

export const { setSelectedBudget, clearSelectedBudget, clearBudgets } = budgetSlice.actions;

export const selectBudgets = (state) => state.budgets.items;
export const selectIsLoading = (state) => state.budgets.isLoading;
export const selectError = (state) => state.budgets.error;
export const selectSelectedBudget = (state) => state.budgets.selectedBudget;

export default budgetSlice.reducer;