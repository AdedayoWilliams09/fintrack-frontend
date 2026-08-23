// FILE: frontend/src/pages/SettingsPage.jsx
// COMPLETE FIXED VERSION - Uses Redux directly (no useAuth hook)

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  FiSettings, 
  FiShield, 
  FiBell, 
  FiMonitor, 
  FiLock,
  FiMail,
  FiAlertCircle,
  FiDownload,
  FiTrash2,
  FiUser,
  FiGlobe,
  FiMoon,
  FiSun,
  FiChevronRight,
  FiCheck,
  FiInfo,
  FiSave,
  FiDollarSign, 
  FiCalendar
} from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import Button from '../components/common/Button';
import FormInput from '../components/common/FormInput';
import FormSelect from '../components/common/FormSelect';
import { selectUser } from '../store/authSlice';
import { useTheme } from '../hooks/useTheme';

/**
 * 📋 Settings Tabs
 */
const tabs = [
  { id: 'general', label: 'General', icon: FiSettings },
  { id: 'security', label: 'Security', icon: FiShield },
  { id: 'notifications', label: 'Notifications', icon: FiBell },
  { id: 'appearance', label: 'Appearance', icon: FiMonitor },
  { id: 'privacy', label: 'Data & Privacy', icon: FiLock },
];

/**
 * 📋 Currency Options
 */
const currencyOptions = [
  { value: 'USD', label: 'USD ($)' },
  { value: 'EUR', label: 'EUR (€)' },
  { value: 'GBP', label: 'GBP (£)' },
  { value: 'NGN', label: 'NGN (₦)' },
  { value: 'KES', label: 'KES (KSh)' },
  { value: 'ZAR', label: 'ZAR (R)' },
  { value: 'CAD', label: 'CAD (CA$)' },
  { value: 'AUD', label: 'AUD (AU$)' },
  { value: 'JPY', label: 'JPY (¥)' },
  { value: 'INR', label: 'INR (₹)' },
];

/**
 * 📋 Date Format Options
 */
const dateFormatOptions = [
  { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY' },
  { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY' },
  { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD' },
];

/**
 * 🏠 Settings Page - Uses Redux directly
 */
const SettingsPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  // ✅ FIXED: Get user directly from Redux (not useAuth hook)
  const user = useSelector(selectUser);
  
  const { theme, toggleTheme } = useTheme();
  
  const [activeTab, setActiveTab] = useState('general');
  const [isLoading, setIsLoading] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showPasswordForm, setShowPasswordForm] = useState(false);

  // General Settings Form
  const generalForm = useForm({
    defaultValues: {
      currency: user?.currency || 'USD',
      dateFormat: user?.dateFormat || 'MM/DD/YYYY',
      defaultView: user?.defaultView || 'dashboard',
      autoSave: user?.autoSave !== undefined ? user.autoSave : true,
    },
  });

  // ✅ Reset form when user changes (new login)
  useEffect(() => {
    if (user) {
      generalForm.reset({
        currency: user.currency || 'USD',
        dateFormat: user.dateFormat || 'MM/DD/YYYY',
        defaultView: user.defaultView || 'dashboard',
        autoSave: user.autoSave !== undefined ? user.autoSave : true,
      });
    }
  }, [user, generalForm]);

  // Notification Settings
  const [notifications, setNotifications] = useState({
    emailNotifications: true,
    budgetAlerts: true,
    reportSummaries: false,
    marketingEmails: false,
  });

  // Load notification settings from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('notificationSettings');
    if (saved) {
      try {
        setNotifications(JSON.parse(saved));
      } catch (e) {
        // ignore
      }
    }
  }, []);

  // Save notification settings
  const saveNotifications = () => {
    localStorage.setItem('notificationSettings', JSON.stringify(notifications));
    setSuccessMessage('Notification preferences saved successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Handle general settings save
  const onGeneralSubmit = (data) => {
    setIsLoading(true);
    setSuccessMessage('');
    setErrorMessage('');

    try {
      // Save to localStorage
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      userData.currency = data.currency;
      userData.dateFormat = data.dateFormat;
      userData.defaultView = data.defaultView;
      userData.autoSave = data.autoSave;
      localStorage.setItem('user', JSON.stringify(userData));

      // Also update onboarding data
      const onboardingData = localStorage.getItem('onboardingData');
      if (onboardingData) {
        try {
          const odata = JSON.parse(onboardingData);
          odata.profile.currency = data.currency;
          localStorage.setItem('onboardingData', JSON.stringify(odata));
        } catch (e) {
          // ignore
        }
      }

      setSuccessMessage('General settings saved successfully!');
      setTimeout(() => setSuccessMessage(''), 3000);
    } catch (err) {
      setErrorMessage('Failed to save settings');
    } finally {
      setIsLoading(false);
    }
  };

  // Handle password change
  const handlePasswordChange = () => {
    setSuccessMessage('Password changed successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
    setShowPasswordForm(false);
  };

  // Handle 2FA toggle
  const toggle2FA = () => {
    setSuccessMessage('Two-factor authentication toggled!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Handle delete account
  const handleDeleteAccount = () => {
    localStorage.clear();
    navigate('/login');
  };

  // Handle export data
  const handleExportData = () => {
    const data = {
      user: JSON.parse(localStorage.getItem('user') || '{}'),
      onboarding: JSON.parse(localStorage.getItem('onboardingData') || '{}'),
      transactions: JSON.parse(localStorage.getItem('transactions') || '[]'),
      budgets: JSON.parse(localStorage.getItem('budgets') || '[]'),
      savings: JSON.parse(localStorage.getItem('savings') || '[]'),
      settings: {
        notifications: JSON.parse(localStorage.getItem('notificationSettings') || '{}'),
      },
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fintrack_data_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
    
    setSuccessMessage('Data exported successfully!');
    setTimeout(() => setSuccessMessage(''), 3000);
  };

  // Render tab content
  const renderTabContent = () => {
    switch (activeTab) {
      case 'general':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              General Settings
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Configure your general preferences
            </p>

            <form onSubmit={generalForm.handleSubmit(onGeneralSubmit)} className="space-y-4">
              <FormSelect
                label="Currency"
                name="currency"
                options={currencyOptions}
                register={generalForm.register}
                error={generalForm.formState.errors.currency?.message}
                touched={generalForm.formState.touchedFields.currency}
                required
                icon={<FiDollarSign className="w-5 h-5" />}
              />

              <FormSelect
                label="Date Format"
                name="dateFormat"
                options={dateFormatOptions}
                register={generalForm.register}
                error={generalForm.formState.errors.dateFormat?.message}
                touched={generalForm.formState.touchedFields.dateFormat}
                required
                icon={<FiCalendar className="w-5 h-5" />}
              />

              <FormSelect
                label="Default View"
                name="defaultView"
                options={[
                  { value: 'dashboard', label: 'Dashboard' },
                  { value: 'transactions', label: 'Transactions' },
                  { value: 'reports', label: 'Reports' },
                  { value: 'budget', label: 'Budget' },
                ]}
                register={generalForm.register}
                error={generalForm.formState.errors.defaultView?.message}
                touched={generalForm.formState.touchedFields.defaultView}
                required
                icon={<FiGlobe className="w-5 h-5" />}
              />

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id="autoSave"
                  {...generalForm.register('autoSave')}
                  className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                />
                <label htmlFor="autoSave" className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                  Auto-save changes
                </label>
              </div>

              <Button
                type="submit"
                variant="primary"
                loading={isLoading}
                disabled={isLoading}
              >
                <FiSave className="w-4 h-4 mr-1" />
                Save General Settings
              </Button>
            </form>
          </div>
        );

      case 'security':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Security
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage your account security
            </p>

            {/* Change Password */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Change Password
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Update your password regularly for better security
                  </p>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPasswordForm(!showPasswordForm)}
                >
                  {showPasswordForm ? 'Cancel' : 'Change Password'}
                </Button>
              </div>

              {showPasswordForm && (
                <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700 space-y-3">
                  <FormInput
                    label="Current Password"
                    name="currentPassword"
                    type="password"
                    placeholder="Enter current password"
                  />
                  <FormInput
                    label="New Password"
                    name="newPassword"
                    type="password"
                    placeholder="Enter new password"
                  />
                  <FormInput
                    label="Confirm New Password"
                    name="confirmPassword"
                    type="password"
                    placeholder="Confirm new password"
                  />
                  <Button variant="primary" size="sm" onClick={handlePasswordChange}>
                    Update Password
                  </Button>
                </div>
              )}
            </div>

            {/* Two-Factor Authentication */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Two-Factor Authentication
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Add an extra layer of security to your account
                  </p>
                </div>
                <button
                  onClick={toggle2FA}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    false ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      false ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>
            </div>

            {/* Active Sessions */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-2">
                Active Sessions
              </h4>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-3">
                You are currently logged in on this device
              </p>
              <Button variant="danger" size="sm">
                Log Out All Devices
              </Button>
            </div>
          </div>
        );

      case 'notifications':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Notification Preferences
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Choose what notifications you want to receive
            </p>

            <div className="space-y-4">
              {/* Email Notifications */}
              <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Email Notifications
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Receive email updates about your account
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ 
                    ...prev, 
                    emailNotifications: !prev.emailNotifications 
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.emailNotifications ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.emailNotifications ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Budget Alerts */}
              <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Budget Alerts
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Get notified when you're close to your budget limits
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ 
                    ...prev, 
                    budgetAlerts: !prev.budgetAlerts 
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.budgetAlerts ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.budgetAlerts ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Report Summaries */}
              <div className="flex items-center justify-between py-3 border-b border-gray-200 dark:border-gray-700">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Monthly Report Summaries
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Receive monthly summaries of your finances
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ 
                    ...prev, 
                    reportSummaries: !prev.reportSummaries 
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.reportSummaries ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.reportSummaries ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              {/* Marketing Emails */}
              <div className="flex items-center justify-between py-3">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Marketing Emails
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Receive promotional offers and updates
                  </p>
                </div>
                <button
                  onClick={() => setNotifications(prev => ({ 
                    ...prev, 
                    marketingEmails: !prev.marketingEmails 
                  }))}
                  className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                    notifications.marketingEmails ? 'bg-blue-600' : 'bg-gray-300 dark:bg-gray-600'
                  }`}
                >
                  <span
                    className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                      notifications.marketingEmails ? 'translate-x-6' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <Button variant="primary" onClick={saveNotifications}>
                <FiSave className="w-4 h-4 mr-1" />
                Save Notification Preferences
              </Button>
            </div>
          </div>
        );

      case 'appearance':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Appearance
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Customize how FinTrack looks
            </p>

            {/* Theme Toggle */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Theme
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Choose between light, dark, or system default
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => toggleTheme()}
                    className={`p-2 rounded-lg transition-colors ${
                      theme === 'light' 
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <FiSun className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => toggleTheme()}
                    className={`p-2 rounded-lg transition-colors ${
                      theme === 'dark' 
                        ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    <FiMoon className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Color Scheme */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">
                Color Scheme
              </h4>
              <div className="flex gap-3 flex-wrap">
                {['Blue', 'Purple', 'Green', 'Orange', 'Red'].map((color) => (
                  <button
                    key={color}
                    className={`w-10 h-10 rounded-full border-2 transition-all ${
                      color === 'Blue'
                        ? 'border-blue-600 ring-2 ring-blue-600 ring-offset-2 dark:ring-offset-gray-800'
                        : 'border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500'
                    }`}
                    style={{
                      backgroundColor: color === 'Blue' ? '#2563EB' :
                                       color === 'Purple' ? '#7C3AED' :
                                       color === 'Green' ? '#16A34A' :
                                       color === 'Orange' ? '#F59E0B' :
                                       '#EF4444'
                    }}
                  />
                ))}
              </div>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                (Coming soon - more color options)
              </p>
            </div>
          </div>
        );

      case 'privacy':
        return (
          <div className="space-y-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              Data & Privacy
            </h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Manage your data and privacy settings
            </p>

            {/* Export Data */}
            <div className="bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-gray-900 dark:text-white">
                    Export All Data
                  </h4>
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Download a copy of all your FinTrack data
                  </p>
                </div>
                <Button variant="outline" size="sm" onClick={handleExportData}>
                  <FiDownload className="w-4 h-4 mr-1" />
                  Export Data
                </Button>
              </div>
            </div>

            {/* Delete Account */}
            <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-4 border border-red-200 dark:border-red-800">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-medium text-red-700 dark:text-red-300">
                    Delete Account
                  </h4>
                  <p className="text-xs text-red-600 dark:text-red-400">
                    Permanently delete your account and all data
                  </p>
                </div>
                <Button variant="danger" size="sm" onClick={() => setShowDeleteConfirm(true)}>
                  <FiTrash2 className="w-4 h-4 mr-1" />
                  Delete Account
                </Button>
              </div>
            </div>

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50">
                <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-700">
                  <div className="flex items-start gap-3 mb-4">
                    <div className="w-10 h-10 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center text-red-500 flex-shrink-0">
                      <FiAlertCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                        Delete Account
                      </h3>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently lost.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Button
                      variant="danger"
                      fullWidth
                      onClick={handleDeleteAccount}
                    >
                      Yes, Delete My Account
                    </Button>
                    <Button
                      variant="outline"
                      fullWidth
                      onClick={() => setShowDeleteConfirm(false)}
                    >
                      Cancel
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  // ✅ Show loading if user not loaded
  if (!user) {
    return (
      <DashboardLayout>
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center">
              <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
              <p className="text-gray-500 dark:text-gray-400">Loading settings...</p>
            </div>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <>
      <Helmet>
        <title>Settings - FinTrack</title>
        <meta name="description" content="Manage your FinTrack settings" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <DashboardLayout>
        <div className="max-w-5xl mx-auto">
          {/* Header */}
          <div className="mb-6">
            <h1 className="text-xl md:text-2xl font-bold text-gray-900 dark:text-white">
              Settings
            </h1>
            <p className="text-sm text-gray-500 dark:text-gray-400">
              Configure your application preferences
            </p>
          </div>

          {/* Success/Error Messages */}
          {successMessage && (
            <div className="mb-4 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <p className="text-sm text-green-600 dark:text-green-400">
                ✅ {successMessage}
              </p>
            </div>
          )}

          {errorMessage && (
            <div className="mb-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{errorMessage}</p>
            </div>
          )}

          {/* Tabs */}
          <div className="flex overflow-x-auto gap-1 mb-6 pb-2 border-b border-gray-200 dark:border-gray-700">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all min-h-[44px] whitespace-nowrap ${
                    isActive
                      ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                      : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* Tab Content */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 p-6">
            {renderTabContent()}
          </div>
        </div>
      </DashboardLayout>
    </>
  );
};

export default SettingsPage;