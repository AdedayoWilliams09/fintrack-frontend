// FILE: frontend/src/store/budgetSlice.js
// COMPLETE FIXED VERSION - Loads from localStorage on refresh

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// ✅ Load budgets from localStorage on initial state
const loadInitialBudgets = () => {
  const stored = localStorage.getItem('budgets');
  if (stored) {
    try {
      const data = JSON.parse(stored);
      return data;
    } catch (e) {
      console.error('Failed to parse budgets:', e);
      return [];
    }
  }
  return [];
};

// Demo budget data (only used if no data exists)
const demoBudgets = [
  {
    id: 1,
    category: 'food',
    amount: 600,
    spent: 450,
    period: 'monthly',
  },
  {
    id: 2,
    category: 'transportation',
    amount: 300,
    spent: 180,
    period: 'monthly',
  },
  {
    id: 3,
    category: 'entertainment',
    amount: 150,
    spent: 95,
    period: 'monthly',
  },
  {
    id: 4,
    category: 'shopping',
    amount: 400,
    spent: 320,
    period: 'monthly',
  },
];

// Check if we're in demo mode
const isDemoMode = () => {
  return import.meta.env.VITE_DEMO_MODE === 'true' || true;
};

// Helper functions for localStorage
const getLocalBudgets = () => {
  const stored = localStorage.getItem('budgets');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      localStorage.setItem('budgets', JSON.stringify(demoBudgets));
      return demoBudgets;
    }
  }
  localStorage.setItem('budgets', JSON.stringify(demoBudgets));
  return demoBudgets;
};

const saveLocalBudgets = (budgets) => {
  localStorage.setItem('budgets', JSON.stringify(budgets));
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
    // ✅ Reset budgets from localStorage
    resetBudgets: (state) => {
      state.items = loadInitialBudgets();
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
        if (action.payload.budgets && action.payload.budgets.length > 0) {
          state.items = action.payload.budgets;
        } else if (state.items.length === 0) {
          const demo = getLocalBudgets();
          state.items = demo;
        }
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

export const { setSelectedBudget, clearSelectedBudget, resetBudgets } = budgetSlice.actions;

export const selectBudgets = (state) => state.budgets.items;
export const selectIsLoading = (state) => state.budgets.isLoading;
export const selectError = (state) => state.budgets.error;
export const selectSelectedBudget = (state) => state.budgets.selectedBudget;

export default budgetSlice.reducer;