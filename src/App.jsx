// FILE: frontend/src/App.jsx


import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { testBackendConnection, selectTestStatus, resetTestStatus } from './store/apiSlice';

/**
 *  Main Application Component
 * 
 *  Child Explanation:
 * "This is the main room of our house. It shows a welcome sign and has a button
 * to check if the backend is awake. When you press the button, it shows what
 * the backend said in the console."
 * 
 *  Technical Explanation:
 * "This component demonstrates Redux Toolkit integration with an async thunk.
 * It uses Tailwind CSS for styling and follows React Hooks patterns."
 */

function App() {
  const dispatch = useDispatch();
  const testStatus = useSelector(selectTestStatus);
  
  // Handler for testing backend connection
  const handleTestConnection = () => {
    // Reset previous test status
    dispatch(resetTestStatus());
    
    // Dispatch the async thunk
    dispatch(testBackendConnection())
      .unwrap()
      .then((result) => {
        console.log(' Backend Connection Successful!');
        console.log(' Response:', result);
      })
      .catch((error) => {
        console.error(' Backend Connection Failed!');
        console.error(' Error:', error);
      });
  };
  
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 text-center">
        {/*  Heading */}
        <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">
          FinTrack
        </h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">
          Personal Finance Tracker
        </p>
        
        {/*  Status Display */}
        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg p-4 mb-6">
          <h2 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">
            Backend Status
          </h2>
          <div className="flex items-center justify-center gap-2">
            <div className={`w-3 h-3 rounded-full ${
              testStatus.loading ? 'bg-yellow-400 animate-pulse' :
              testStatus.success ? 'bg-green-500' :
              testStatus.error ? 'bg-red-500' :
              'bg-gray-400 dark:bg-gray-500'
            }`}></div>
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              {testStatus.loading ? 'Checking...' :
               testStatus.success ? 'Connected ✅' :
               testStatus.error ? 'Failed ❌' :
               'Not Checked'}
            </span>
          </div>
          {testStatus.success && testStatus.data && (
            <div className="mt-2 text-xs text-green-600 dark:text-green-400">
              {testStatus.data.message}
            </div>
          )}
          {testStatus.error && (
            <div className="mt-2 text-xs text-red-600 dark:text-red-400">
              {testStatus.error.message || 'Connection failed'}
            </div>
          )}
        </div>
        
        {/*  Test Button */}
        <button
          onClick={handleTestConnection}
          disabled={testStatus.loading}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-3 px-4 rounded-lg transition-colors duration-200 min-h-[44px] cursor-pointer disabled:cursor-not-allowed"
        >
          {testStatus.loading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></span>
              Testing...
            </span>
          ) : (
            ' Test Backend Connection'
          )}
        </button>
        
        {/*  Instructions */}
        <p className="mt-4 text-xs text-gray-500 dark:text-gray-400">
          Click the button above to test the connection to the backend API.
          <br />
          Check the browser console (F12 → Console) for detailed logs.
        </p>
      </div>
    </div>
  );
}

export default App;