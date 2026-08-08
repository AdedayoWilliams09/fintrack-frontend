// FILE: frontend/src/store/store.js


import { configureStore } from '@reduxjs/toolkit';
import apiReducer from './apiSlice';
import authReducer from './authSlice';
import transactionReducer from './transactionSlice'; 
import budgetReducer from './budgetSlice';
import savingsReducer from './savingsSlice';
import notificationsReducer from './notificationsSlice';
import adminReducer from './adminSlice';

/**
 *  Redux Store Configuration
 * 
 *  Child Explanation:
 * "This is like the main office where all the filing cabinets are kept.
 * It's where all the information in your app lives."
 * 
 *  Technical Explanation:
 * "configureStore creates the Redux store with best practices enabled by default
 * (Redux DevTools, middleware, etc.)."
 */

export const store = configureStore({
  reducer: {
    api: apiReducer,
    auth: authReducer,
    transactions: transactionReducer,
    budgets: budgetReducer,
    savings: savingsReducer,
     notifications: notificationsReducer,
     admin: adminReducer,
  },
  // DevTools is automatically enabled in development
  devTools: process.env.NODE_ENV !== 'production',
});

