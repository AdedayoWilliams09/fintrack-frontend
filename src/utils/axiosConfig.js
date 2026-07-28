// FILE: frontend/src/utils/axiosConfig.js


import axios from 'axios';

/**
 *  Axios HTTP Client Configuration
 * 
 *  Child Explanation:
 * "This is like giving our mail carrier a special ID badge and a watch.
 * The ID badge helps them know where to go, and the watch makes sure
 * they don't wait too long for a reply."
 * 
 *  Technical Explanation:
 * "This creates a configured Axios instance with base URL, timeout,
 * and interceptors for request/response logging and error handling."
 */

// Create the Axios instance
const api = axios.create({
  // Base URL from environment variables
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  
  // Timeout after 10 seconds
  timeout: 10000,
  
  // Default headers
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Request Interceptor
 * 
 *  "Before sending a letter, we check it's properly addressed and stamped"
 *  "Modifies the request configuration before it's sent"
 */
api.interceptors.request.use(
  (config) => {
    // Log request in development
    if (import.meta.env.DEV) {
      console.log(' Request:', config.method.toUpperCase(), config.url);
      console.log(' Request Data:', config.data || 'No data');
    }
    return config;
  },
  (error) => {
    console.error(' Request Error:', error);
    return Promise.reject(error);
  }
);

/**
 * Response Interceptor
 * 
 *  "When a reply comes back, we check if it's good news or bad news"
 *  "Handles responses and errors uniformly"
 */
api.interceptors.response.use(
  (response) => {
    // Log response in development
    if (import.meta.env.DEV) {
      console.log(' Response:', response.status, response.config.url);
      console.log(' Response Data:', response.data);
    }
    return response;
  },
  (error) => {
    // Handle different types of errors
    if (error.code === 'ECONNABORTED') {
      console.error(' Request timeout - Server took too long to respond');
    } else if (error.response) {
      // Server responded with error status
      console.error(' Server Error:', error.response.status, error.response.data);
    } else if (error.request) {
      // No response received
      console.error(' Network Error - Server is not responding');
    } else {
      // Something else went wrong
      console.error(' Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

export default api;