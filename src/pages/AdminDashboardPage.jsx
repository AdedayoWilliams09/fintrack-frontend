// FILE: frontend/src/pages/AdminDashboardPage.jsx
// COMPLETE - Admin Dashboard Page

import React, { useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import { fetchAdminStats, fetchUserActivity } from '../store/adminSlice';
import AdminStats from '../components/admin/AdminStats';
import UserActivity from '../components/admin/UserActivity';
import Spinner from '../components/common/Spinner';

/**
 * AdminDashboardPage Component
 * 
 * Child Explanation:
 * "This is the main admin page that shows all the important numbers
 * and what's happening on the platform."
 * 
 * Technical Explanation:
 * "Admin dashboard that displays platform metrics and user activity.
 * Fetches data from admin slice and handles loading/error states."
 */
const AdminDashboardPage = () => {
  const dispatch = useDispatch();
  const { stats, activity, loading, error } = useSelector((state) => state.admin);

  useEffect(() => {
    // Fetch admin data when component mounts
    dispatch(fetchAdminStats());
    dispatch(fetchUserActivity());
  }, [dispatch]);

  if (loading && !stats) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>Admin Dashboard - FinTrack</title>
        <meta name="description" content="Platform administration dashboard for FinTrack" />
      </Helmet>

      <div className="space-y-6">
        {/* Page header */}
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Welcome back! Here's what's happening on your platform.
          </p>
        </div>

        {/* Stats section */}
        <AdminStats stats={stats} loading={loading} />

        {/* Activity section */}
        <UserActivity activity={activity} loading={loading} />

        {/* Error handling */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-600 dark:text-red-400">{error}</p>
            <button
              onClick={() => {
                dispatch(fetchAdminStats());
                dispatch(fetchUserActivity());
              }}
              className="mt-2 text-sm text-red-700 dark:text-red-300 underline hover:no-underline"
            >
              Try again
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default AdminDashboardPage;