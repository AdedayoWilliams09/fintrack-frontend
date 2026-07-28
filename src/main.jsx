// FILE: frontend/src/main.jsx
// MODIFIED: Add Router and Helmet

import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { store } from './store/store.js';
import { router } from './router.jsx';
import './index.css';

/**
 *  Application Entry Point
 * 
 *  Child Explanation:
 * "This is like the front door of the house. It sets everything up:
 * - Redux: The filing cabinet for data
 * - Router: The map for navigation
 * - Helmet: The name tags for each page"
 * 
 *  Technical Explanation:
 * "The entry point wraps the app with providers for Redux,
 * React Router, and Helmet for SEO."
 */

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <HelmetProvider>
      <Provider store={store}>
        <RouterProvider router={router} />
      </Provider>
    </HelmetProvider>
  </React.StrictMode>,
);