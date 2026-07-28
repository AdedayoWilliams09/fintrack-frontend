// FILE: frontend/src/main.jsx


import React from 'react';
import ReactDOM from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store/store.js';
import App from './App.jsx';
import './index.css';

/**
 *  Application Entry Point
 * 
 *  Child Explanation:
 * "This is like the front door of your house. It's where everything starts.
 * The Provider is like a power plug that gives Redux electricity to work."
 * 
 *  Technical Explanation:
 * "The Provider component makes the Redux store available to all components
 * in the component tree using React Context."
 */

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <App />
    </Provider>
  </React.StrictMode>,
);