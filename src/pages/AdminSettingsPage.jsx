// FILE: frontend/src/pages/AdminSettingsPage.jsx
// CREATED: New file

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import { fetchSettings, updateSettings } from '../store/adminSlice';
import SettingsForm from '../components/admin/SettingsForm';
import Spinner from '../components/common/Spinner';
import { FiSettings } from 'react-icons/fi';

/**
 * AdminSettingsPage Component
 * 
 * Child Explanation:
 * "This is where admins can change how the whole app works -
 * like changing the name, currency, or turning features on/off."
 * 
 * Technical Explanation:
 * "Admin settings page for platform configuration. Fetches current
 * settings and allows updates with validation and feedback."
 */
const AdminSettingsPage = () => {
  const dispatch = useDispatch();
  const { settings, loading, error } = useSelector((state) => state.admin);
  const [saveStatus, setSaveStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    dispatch(fetchSettings());
  }, [dispatch]);

  const handleSaveSettings = async (formData) => {
    setSaveStatus({ type: '', message: '' });
    
    try {
      const result = await dispatch(updateSettings(formData)).unwrap();
      setSaveStatus({
        type: 'success',
        message: 'Settings saved successfully!'
      });
      
      // Auto-clear success message after 5 seconds
      setTimeout(() => {
        setSaveStatus({ type: '', message: '' });
      }, 5000);
    } catch (err) {
      setSaveStatus({
        type: 'error',
        message: err || 'Failed to save settings. Please try again.'
      });
    }
  };

  if (loading && !settings) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Platform Settings - FinTrack Admin</title>
        <meta name="description" content="Configure platform settings and preferences." />
      </Helmet>

      <div className="space-y-6">
        {/* Page Header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <FiSettings className="w-6 h-6" />
            Platform Settings
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Configure platform-wide settings and preferences
          </p>
        </div>

        {/* Status Messages */}
        {saveStatus.message && (
          <div className={`p-4 rounded-lg border ${
            saveStatus.type === 'success'
              ? 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-700 dark:text-green-300'
              : 'bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800 text-red-700 dark:text-red-300'
          }`}>
            {saveStatus.message}
          </div>
        )}

        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-600 dark:text-red-400">{error}</p>
            <button
              onClick={() => dispatch(fetchSettings())}
              className="mt-2 text-sm text-red-700 dark:text-red-300 underline hover:no-underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Settings Form */}
        <SettingsForm
          settings={settings}
          loading={loading}
          onSave={handleSaveSettings}
          isSaving={saveStatus.type === 'loading'}
        />
      </div>
    </>
  );
};

export default AdminSettingsPage;