// FILE: frontend/src/store/apiSlice.js


import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../utils/axiosConfig';

/**
 *  Async Thunk for Testing Backend Connection
 * 
 *  Child Explanation:
 * "This is like sending a message to the backend saying 'Are you there?'
 * It waits for a reply and lets us know if the backend is awake."
 * 
 *  Technical Explanation:
 * "createAsyncThunk creates an async action that handles loading, success, and error states.
 * It automatically dispatches pending, fulfilled, and rejected actions."
 */
export const testBackendConnection = createAsyncThunk(
  'api/testBackend',
  async (_, { rejectWithValue }) => {
    try {
      // Make GET request to /api/test
      const response = await api.get('/api/test');
      return response.data;
    } catch (error) {
      // Handle different error types
      if (error.response) {
        // Server responded with an error
        return rejectWithValue(error.response.data);
      } else if (error.request) {
        // No response from server
        return rejectWithValue({
          message: 'Cannot connect to backend server. Please make sure the server is running.'
        });
      } else {
        // Something else went wrong
        return rejectWithValue({
          message: error.message || 'An unexpected error occurred'
        });
      }
    }
  }
);

/**
 *  API Slice
 * 
 *  "This is the drawer in our filing cabinet that keeps track of backend communication"
 *  "Manages the state for API calls including loading, success, and error states"
 */
const apiSlice = createSlice({
  name: 'api',
  initialState: {
    testStatus: {
      loading: false,
      success: false,
      data: null,
      error: null,
    },
  },
  reducers: {
    // Reset test status
    resetTestStatus: (state) => {
      state.testStatus = {
        loading: false,
        success: false,
        data: null,
        error: null,
      };
    },
  },
  extraReducers: (builder) => {
    builder
      // When the test starts
      .addCase(testBackendConnection.pending, (state) => {
        state.testStatus.loading = true;
        state.testStatus.success = false;
        state.testStatus.error = null;
      })
      // When the test succeeds
      .addCase(testBackendConnection.fulfilled, (state, action) => {
        state.testStatus.loading = false;
        state.testStatus.success = true;
        state.testStatus.data = action.payload;
      })
      // When the test fails
      .addCase(testBackendConnection.rejected, (state, action) => {
        state.testStatus.loading = false;
        state.testStatus.success = false;
        state.testStatus.error = action.payload;
      });
  },
});

// Export actions
export const { resetTestStatus } = apiSlice.actions;

// Export selectors
export const selectTestStatus = (state) => state.api.testStatus;

// Export reducer
export default apiSlice.reducer;