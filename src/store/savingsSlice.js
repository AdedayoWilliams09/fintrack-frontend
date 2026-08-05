// FILE: frontend/src/store/savingsSlice.js


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Load savings from localStorage on initial state
const loadInitialSavings = () => {
  const stored = localStorage.getItem('savings');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [];
    }
  }
  return [];
};

// Demo savings data
const demoSavings = [
  {
    id: 1,
    name: 'Emergency Fund',
    target: 10000,
    saved: 4500,
    deadline: new Date(2026, 12, 31).toISOString(),
    category: 'emergency',
    createdAt: new Date(2026, 6, 1).toISOString(),
  },
  {
    id: 2,
    name: 'Vacation',
    target: 5000,
    saved: 2000,
    deadline: new Date(2026, 8, 15).toISOString(),
    category: 'travel',
    createdAt: new Date(2026, 6, 15).toISOString(),
  },
  {
    id: 3,
    name: 'New Laptop',
    target: 1500,
    saved: 800,
    deadline: new Date(2026, 10, 1).toISOString(),
    category: 'shopping',
    createdAt: new Date(2026, 7, 1).toISOString(),
  },
];

// Check if we're in demo mode
const isDemoMode = () => {
  return import.meta.env.VITE_DEMO_MODE === 'true' || true;
};

// Helper functions for localStorage
const getLocalSavings = () => {
  const stored = localStorage.getItem('savings');
  if (stored) {
    try {
      return JSON.parse(stored);
    } catch (e) {
      return [];
    }
  }
  localStorage.setItem('savings', JSON.stringify(demoSavings));
  return demoSavings;
};

const saveLocalSavings = (savings) => {
  localStorage.setItem('savings', JSON.stringify(savings));
};

// Async thunks
export const fetchSavings = createAsyncThunk(
  'savings/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      if (isDemoMode()) {
        await new Promise(resolve => setTimeout(resolve, 300));
        const savings = getLocalSavings();
        return { savings };
      }
      return { savings: getLocalSavings() };
    } catch (error) {
      return rejectWithValue('Failed to fetch savings goals');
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
      return { saving: { ...savingsData, id: Date.now(), saved: 0 } };
    } catch (error) {
      return rejectWithValue('Failed to add savings goal');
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
      return { saving: { ...data, id } };
    } catch (error) {
      return rejectWithValue('Failed to update savings goal');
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
      return { id };
    } catch (error) {
      return rejectWithValue('Failed to delete savings goal');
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
      return { saving: { ...data, id } };
    } catch (error) {
      return rejectWithValue('Failed to contribute to savings');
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
        state.items = action.payload.savings;
      })
      .addCase(fetchSavings.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to fetch savings goals';
      })
      // Add
      .addCase(addSavings.fulfilled, (state, action) => {
        state.items.push(action.payload.saving);
      })
      // Update
      .addCase(updateSavings.fulfilled, (state, action) => {
        const index = state.items.findIndex(s => s.id === action.payload.saving.id);
        if (index !== -1) {
          state.items[index] = action.payload.saving;
        }
      })
      // Delete
      .addCase(deleteSavings.fulfilled, (state, action) => {
        state.items = state.items.filter(s => s.id !== action.payload.id);
      })
      // Contribute
      .addCase(contributeToSavings.fulfilled, (state, action) => {
        const index = state.items.findIndex(s => s.id === action.payload.saving.id);
        if (index !== -1) {
          state.items[index] = action.payload.saving;
        }
      });
  },
});

export const { setSelectedGoal, clearSelectedGoal } = savingsSlice.actions;

export const selectSavings = (state) => state.savings.items;
export const selectIsLoading = (state) => state.savings.isLoading;
export const selectError = (state) => state.savings.error;
export const selectSelectedGoal = (state) => state.savings.selectedGoal;

export default savingsSlice.reducer;