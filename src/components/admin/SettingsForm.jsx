// FILE: frontend/src/components/admin/SettingsForm.jsx
// FIXED - Added Spinner import

import React, { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import Button from '../common/Button';
import ToggleSwitch from '../common/ToggleSwitch';
import Spinner from '../common/Spinner'; // ← ADD THIS IMPORT
import { FiSave, FiRefreshCw } from 'react-icons/fi';

/**
 * Settings Form Validation Schema
 */
const settingsSchema = z.object({
  siteName: z.string().min(2, 'Site name must be at least 2 characters').max(50, 'Site name is too long'),
  defaultCurrency: z.string().min(1, 'Please select a currency'),
  supportEmail: z.string().email('Please enter a valid email address'),
  enableRegistration: z.boolean(),
  enableEmailNotifications: z.boolean(),
  enableBudgetAlerts: z.boolean(),
  enableSavingsGoals: z.boolean(),
  enableReports: z.boolean(),
  maintenanceMode: z.boolean(),
});

/**
 * SettingsForm Component
 * 
 * Child Explanation:
 * "This is a big form where admins can change how the app works.
 * They can change the name, currency, email settings, and turn features on/off."
 * 
 * Technical Explanation:
 * "Form component for platform settings with validation using react-hook-form
 * and Zod schema. Handles general, email, and feature flag settings."
 */
const SettingsForm = ({ settings, loading, onSave, isSaving }) => {
  const [isDirty, setIsDirty] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    watch,
    setValue,
    reset,
  } = useForm({
    resolver: zodResolver(settingsSchema),
    defaultValues: settings || {
      siteName: 'FinTrack',
      defaultCurrency: 'USD',
      supportEmail: 'support@fintrack.com',
      enableRegistration: true,
      enableEmailNotifications: true,
      enableBudgetAlerts: true,
      enableSavingsGoals: true,
      enableReports: true,
      maintenanceMode: false,
    },
  });

  // Watch for changes to enable dirty state
  useEffect(() => {
    const subscription = watch(() => setIsDirty(true));
    return () => subscription.unsubscribe();
  }, [watch]);

  const onSubmit = (data) => {
    onSave(data);
    setIsDirty(false);
  };

  const handleReset = () => {
    if (settings) {
      reset(settings);
      setIsDirty(false);
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-8">
        <div className="flex items-center justify-center min-h-[200px]">
          <Spinner size="lg" />
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      {/* General Settings Section */}
      <section className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">General Settings</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Basic platform configuration</p>
        </div>
        <div className="p-6 space-y-4">
          {/* Site Name */}
          <div>
            <label htmlFor="siteName" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Site Name
            </label>
            <input
              id="siteName"
              type="text"
              {...register('siteName')}
              className={`w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border ${
                errors.siteName ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              } rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:text-white`}
              placeholder="Enter site name"
            />
            {errors.siteName && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.siteName.message}</p>
            )}
          </div>

          {/* Default Currency */}
          <div>
            <label htmlFor="defaultCurrency" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Default Currency
            </label>
            <select
              id="defaultCurrency"
              {...register('defaultCurrency')}
              className={`w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border ${
                errors.defaultCurrency ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              } rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:text-white`}
            >
              <option value="USD">USD - US Dollar</option>
              <option value="EUR">EUR - Euro</option>
              <option value="GBP">GBP - British Pound</option>
              <option value="NGN">NGN - Nigerian Naira</option>
              <option value="CAD">CAD - Canadian Dollar</option>
              <option value="AUD">AUD - Australian Dollar</option>
              <option value="JPY">JPY - Japanese Yen</option>
              <option value="INR">INR - Indian Rupee</option>
            </select>
            {errors.defaultCurrency && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.defaultCurrency.message}</p>
            )}
          </div>
        </div>
      </section>

      {/* Email Settings Section */}
      <section className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Email Settings</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Configure email notifications</p>
        </div>
        <div className="p-6 space-y-4">
          {/* Support Email */}
          <div>
            <label htmlFor="supportEmail" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
              Support Email
            </label>
            <input
              id="supportEmail"
              type="email"
              {...register('supportEmail')}
              className={`w-full px-4 py-2 bg-gray-50 dark:bg-gray-900 border ${
                errors.supportEmail ? 'border-red-500' : 'border-gray-300 dark:border-gray-600'
              } rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:text-white`}
              placeholder="Enter support email"
            />
            {errors.supportEmail && (
              <p className="mt-1 text-sm text-red-600 dark:text-red-400">{errors.supportEmail.message}</p>
            )}
          </div>
        </div>
      </section>

      {/* Feature Flags Section */}
      <section className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900/50">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Feature Flags</h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">Enable or disable platform features</p>
        </div>
        <div className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Enable Registration */}
            <ToggleSwitch
              label="Enable Registration"
              description="Allow new users to sign up"
              checked={watch('enableRegistration')}
              onChange={(checked) => setValue('enableRegistration', checked)}
            />

            {/* Enable Email Notifications */}
            <ToggleSwitch
              label="Email Notifications"
              description="Send email notifications to users"
              checked={watch('enableEmailNotifications')}
              onChange={(checked) => setValue('enableEmailNotifications', checked)}
            />

            {/* Enable Budget Alerts */}
            <ToggleSwitch
              label="Budget Alerts"
              description="Send alerts when users exceed budgets"
              checked={watch('enableBudgetAlerts')}
              onChange={(checked) => setValue('enableBudgetAlerts', checked)}
            />

            {/* Enable Savings Goals */}
            <ToggleSwitch
              label="Savings Goals"
              description="Allow users to set savings goals"
              checked={watch('enableSavingsGoals')}
              onChange={(checked) => setValue('enableSavingsGoals', checked)}
            />

            {/* Enable Reports */}
            <ToggleSwitch
              label="Reports & Analytics"
              description="Show reports and analytics to users"
              checked={watch('enableReports')}
              onChange={(checked) => setValue('enableReports', checked)}
            />

            {/* Maintenance Mode */}
            <ToggleSwitch
              label="Maintenance Mode"
              description="Put the platform in maintenance mode"
              checked={watch('maintenanceMode')}
              onChange={(checked) => setValue('maintenanceMode', checked)}
              warning
            />
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-end pt-4 border-t border-gray-200 dark:border-gray-700">
        <Button
          type="button"
          variant="outline"
          onClick={handleReset}
          disabled={!isDirty || isSaving}
        >
          <FiRefreshCw className="w-4 h-4 mr-2" />
          Reset
        </Button>
        <Button
          type="submit"
          variant="primary"
          size="lg"
          loading={isSaving}
          disabled={!isDirty || isSaving}
        >
          <FiSave className="w-4 h-4 mr-2" />
          Save Settings
        </Button>
      </div>
    </form>
  );
};

export default SettingsForm;