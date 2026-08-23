// FILE: frontend/src/store/transactionSlice.js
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

// ✅ Load transactions for current user
const loadInitialTransactions = () => {
  const storageKey = getStorageKey('transactions');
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

const getLocalTransactions = () => {
  const storageKey = getStorageKey('transactions');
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

const saveLocalTransactions = (transactions) => {
  const storageKey = getStorageKey('transactions');
  localStorage.setItem(storageKey, JSON.stringify(transactions));
};

const isDemoMode = () => {
  return import.meta.env.VITE_DEMO_MODE === 'true' || true;
};

// Async thunks
export const fetchTransactions = createAsyncThunk(
  'transactions/fetchAll',
  async (_, { rejectWithValue }) => {
    if (isDemoMode()) {
      await new Promise(resolve => setTimeout(resolve, 500));
      const transactions = getLocalTransactions();
      return { transactions };
    }
    try {
      return { transactions: getLocalTransactions() };
    } catch (error) {
      return rejectWithValue('Failed to fetch transactions');
    }
  }
);

export const addTransaction = createAsyncThunk(
  'transactions/add',
  async (transactionData, { rejectWithValue }) => {
    if (isDemoMode()) {
      await new Promise(resolve => setTimeout(resolve, 500));
      const transactions = getLocalTransactions();
      const newTransaction = {
        id: Date.now(),
        ...transactionData,
        createdAt: new Date().toISOString(),
      };
      const updated = [newTransaction, ...transactions];
      saveLocalTransactions(updated);
      return { transaction: newTransaction };
    }
    try {
      const response = await api.post('/transactions', transactionData);
      return response.data;
    } catch (error) {
      return rejectWithValue('Failed to add transaction');
    }
  }
);

export const updateTransaction = createAsyncThunk(
  'transactions/update',
  async ({ id, data }, { rejectWithValue }) => {
    if (isDemoMode()) {
      await new Promise(resolve => setTimeout(resolve, 500));
      const transactions = getLocalTransactions();
      const index = transactions.findIndex(t => t.id === id);
      if (index === -1) {
        return rejectWithValue('Transaction not found');
      }
      const updated = [...transactions];
      updated[index] = { ...updated[index], ...data };
      saveLocalTransactions(updated);
      return { transaction: updated[index] };
    }
    try {
      const response = await api.put(`/transactions/${id}`, data);
      return response.data;
    } catch (error) {
      return rejectWithValue('Failed to update transaction');
    }
  }
);

export const deleteTransaction = createAsyncThunk(
  'transactions/delete',
  async (id, { rejectWithValue }) => {
    if (isDemoMode()) {
      await new Promise(resolve => setTimeout(resolve, 500));
      const transactions = getLocalTransactions();
      const filtered = transactions.filter(t => t.id !== id);
      saveLocalTransactions(filtered);
      return { id };
    }
    try {
      await api.delete(`/transactions/${id}`);
      return { id };
    } catch (error) {
      return rejectWithValue('Failed to delete transaction');
    }
  }
);

const initialState = {
  items: loadInitialTransactions(),
  filteredItems: loadInitialTransactions(),
  isLoading: false,
  error: null,
  filters: {
    search: '',
    category: '',
    type: '',
    sortBy: 'date_desc',
  },
  pagination: {
    currentPage: 1,
    itemsPerPage: 10,
    totalItems: 0,
    totalPages: 0,
  },
};

const transactionSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filters = { ...state.filters, ...action.payload };
      state.pagination.currentPage = 1;
      transactionSlice.caseReducers.applyFilters(state);
    },
    clearFilters: (state) => {
      state.filters = initialState.filters;
      state.pagination.currentPage = 1;
      transactionSlice.caseReducers.applyFilters(state);
    },
    setPage: (state, action) => {
      state.pagination.currentPage = action.payload;
    },
    setItemsPerPage: (state, action) => {
      state.pagination.itemsPerPage = action.payload;
      state.pagination.currentPage = 1;
    },
    applyFilters: (state) => {
      let filtered = [...state.items];
      const { search, category, type, sortBy } = state.filters;

      if (search) {
        const searchLower = search.toLowerCase();
        filtered = filtered.filter(t => 
          t.description.toLowerCase().includes(searchLower) ||
          t.category.toLowerCase().includes(searchLower)
        );
      }

      if (category) {
        filtered = filtered.filter(t => t.category === category);
      }

      if (type) {
        filtered = filtered.filter(t => t.type === type);
      }

      switch (sortBy) {
        case 'date_desc':
          filtered.sort((a, b) => new Date(b.date) - new Date(a.date));
          break;
        case 'date_asc':
          filtered.sort((a, b) => new Date(a.date) - new Date(b.date));
          break;
        case 'amount_desc':
          filtered.sort((a, b) => b.amount - a.amount);
          break;
        case 'amount_asc':
          filtered.sort((a, b) => a.amount - b.amount);
          break;
        default:
          break;
      }

      state.filteredItems = filtered;
      state.pagination.totalItems = filtered.length;
      state.pagination.totalPages = Math.ceil(filtered.length / state.pagination.itemsPerPage);
    },
    // ✅ Clear transactions for current user (on logout)
    clearTransactions: (state) => {
      state.items = [];
      state.filteredItems = [];
      state.pagination.totalItems = 0;
      state.pagination.totalPages = 0;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTransactions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchTransactions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload.transactions;
        transactionSlice.caseReducers.applyFilters(state);
      })
      .addCase(fetchTransactions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload || 'Failed to fetch transactions';
      })
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.items = [action.payload.transaction, ...state.items];
        transactionSlice.caseReducers.applyFilters(state);
      })
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const index = state.items.findIndex(t => t.id === action.payload.transaction.id);
        if (index !== -1) {
          state.items[index] = action.payload.transaction;
        }
        transactionSlice.caseReducers.applyFilters(state);
      })
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t.id !== action.payload.id);
        transactionSlice.caseReducers.applyFilters(state);
      });
  },
});

export const { 
  setFilter, 
  clearFilters, 
  setPage, 
  setItemsPerPage, 
  applyFilters,
  clearTransactions 
} = transactionSlice.actions;

export const selectTransactions = (state) => state.transactions;
export const selectFilteredTransactions = (state) => state.transactions.filteredItems;
export const selectPagination = (state) => state.transactions.pagination;
export const selectFilters = (state) => state.transactions.filters;
export const selectIsLoading = (state) => state.transactions.isLoading;
export const selectError = (state) => state.transactions.error;

export default transactionSlice.reducer;