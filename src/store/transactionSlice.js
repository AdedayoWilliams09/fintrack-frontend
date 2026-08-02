// FILE: frontend/src/store/transactionSlice.js
// COMPLETE FIXED VERSION

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Demo transaction data
const demoTransactions = [
  {
    id: 1,
    date: new Date(2026, 7, 1).toISOString(),
    description: 'Salary Deposit',
    amount: 4500.00,
    type: 'income',
    category: 'salary',
    createdAt: new Date(2026, 7, 1).toISOString(),
  },
  {
    id: 2,
    date: new Date(2026, 7, 2).toISOString(),
    description: 'Grocery Shopping',
    amount: 125.50,
    type: 'expense',
    category: 'food',
    createdAt: new Date(2026, 7, 2).toISOString(),
  },
  {
    id: 3,
    date: new Date(2026, 7, 3).toISOString(),
    description: 'Uber Ride',
    amount: 24.80,
    type: 'expense',
    category: 'transportation',
    createdAt: new Date(2026, 7, 3).toISOString(),
  },
  {
    id: 4,
    date: new Date(2026, 7, 5).toISOString(),
    description: 'Freelance Payment',
    amount: 750.00,
    type: 'income',
    category: 'investment',
    createdAt: new Date(2026, 7, 5).toISOString(),
  },
  {
    id: 5,
    date: new Date(2026, 7, 6).toISOString(),
    description: 'Netflix Subscription',
    amount: 15.99,
    type: 'expense',
    category: 'entertainment',
    createdAt: new Date(2026, 7, 6).toISOString(),
  },
  {
    id: 6,
    date: new Date(2026, 7, 8).toISOString(),
    description: 'Rent Payment',
    amount: 1200.00,
    type: 'expense',
    category: 'rent',
    createdAt: new Date(2026, 7, 8).toISOString(),
  },
  {
    id: 7,
    date: new Date(2026, 7, 10).toISOString(),
    description: 'Freelance Project',
    amount: 1200.00,
    type: 'income',
    category: 'investment',
    createdAt: new Date(2026, 7, 10).toISOString(),
  },
  {
    id: 8,
    date: new Date(2026, 7, 12).toISOString(),
    description: 'Dinner with Friends',
    amount: 85.30,
    type: 'expense',
    category: 'food',
    createdAt: new Date(2026, 7, 12).toISOString(),
  },
  {
    id: 9,
    date: new Date(2026, 7, 15).toISOString(),
    description: 'Electricity Bill',
    amount: 145.20,
    type: 'expense',
    category: 'utilities',
    createdAt: new Date(2026, 7, 15).toISOString(),
  },
  {
    id: 10,
    date: new Date(2026, 7, 18).toISOString(),
    description: 'Bonus Payment',
    amount: 500.00,
    type: 'income',
    category: 'salary',
    createdAt: new Date(2026, 7, 18).toISOString(),
  },
];

// Helper functions
const isDemoMode = () => {
  return import.meta.env.VITE_DEMO_MODE === 'true' || true;
};

const getLocalTransactions = () => {
  const stored = localStorage.getItem('transactions');
  if (stored) {
    return JSON.parse(stored);
  }
  localStorage.setItem('transactions', JSON.stringify(demoTransactions));
  return demoTransactions;
};

const saveLocalTransactions = (transactions) => {
  localStorage.setItem('transactions', JSON.stringify(transactions));
};

// 👈 Async thunks
export const fetchTransactions = createAsyncThunk(
  'transactions/fetchAll',
  async (_, { rejectWithValue }) => {
    if (isDemoMode()) {
      await new Promise(resolve => setTimeout(resolve, 500));
      const transactions = getLocalTransactions();
      return { transactions };
    }
    try {
      // Real API call will go here later
      return { transactions: getLocalTransactions() };
    } catch (error) {
      return rejectWithValue('Failed to fetch transactions');
    }
  }
);

// 👈 ADD THIS: Add transaction thunk
export const addTransaction = createAsyncThunk(
  'transactions/add',
  async (transactionData, { rejectWithValue }) => {
    if (isDemoMode()) {
      await new Promise(resolve => setTimeout(resolve, 500));
      const transactions = getLocalTransactions();
      const roundedAmount = Math.round(transactionData.amount * 100) / 100;
      const newTransaction = {
        id: Date.now(),
        ...transactionData,
        amount: roundedAmount,
        createdAt: new Date().toISOString(),
      };
      const updated = [newTransaction, ...transactions];
      saveLocalTransactions(updated);
      return { transaction: newTransaction };
    }
    try {
      // Real API call will go here later
      return { transaction: { ...transactionData, id: Date.now() } };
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
      const roundedAmount = Math.round(data.amount * 100) / 100;
      const updated = [...transactions];
      updated[index] = { ...updated[index], ...data, amount: roundedAmount };
      saveLocalTransactions(updated);
      return { transaction: updated[index] };
    }
    try {
      // Real API call will go here later
      return { transaction: { ...data, id } };
    } catch (error) {
      return rejectWithValue('Failed to update transaction');
    }
  }
);

// 👈 Keep this: Delete transaction thunk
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
      // Real API call will go here later
      return { id };
    } catch (error) {
      return rejectWithValue('Failed to delete transaction');
    }
  }
);

const initialState = {
  items: [],
  filteredItems: [],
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
  },
  extraReducers: (builder) => {
    builder
      // Fetch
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
      // Add
      .addCase(addTransaction.fulfilled, (state, action) => {
        state.items = [action.payload.transaction, ...state.items];
        transactionSlice.caseReducers.applyFilters(state);
      })
      // Update
      .addCase(updateTransaction.fulfilled, (state, action) => {
        const index = state.items.findIndex(t => t.id === action.payload.transaction.id);
        if (index !== -1) {
          state.items[index] = action.payload.transaction;
        }
        transactionSlice.caseReducers.applyFilters(state);
      })
      // Delete
      .addCase(deleteTransaction.fulfilled, (state, action) => {
        state.items = state.items.filter(t => t.id !== action.payload.id);
        transactionSlice.caseReducers.applyFilters(state);
      });
  },
});

export const { setFilter, clearFilters, setPage, setItemsPerPage, applyFilters } = transactionSlice.actions;

export const selectTransactions = (state) => state.transactions;
export const selectFilteredTransactions = (state) => state.transactions.filteredItems;
export const selectPagination = (state) => state.transactions.pagination;
export const selectFilters = (state) => state.transactions.filters;
export const selectIsLoading = (state) => state.transactions.isLoading;
export const selectError = (state) => state.transactions.error;

export default transactionSlice.reducer;