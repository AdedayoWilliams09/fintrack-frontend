// FILE: frontend/src/pages/AdminUsersPage.jsx
// CREATED: New file

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { useDispatch, useSelector } from 'react-redux';
import { fetchUsers, updateUserRole, deleteUser } from '../store/adminSlice';
import UserTable from '../components/admin/UserTable';
import UserFilters from '../components/admin/UserFilters';
import Spinner from '../components/common/Spinner';
import { FiUsers } from 'react-icons/fi';

/**
 * AdminUsersPage Component
 * 
 * Child Explanation:
 * "This page shows a big list of all the people using the app.
 * Admins can search, filter, and manage users from here."
 * 
 * Technical Explanation:
 * "Admin user management page with filtering, sorting, and pagination.
 * Fetches user data from Redux store and handles CRUD operations."
 */
const AdminUsersPage = () => {
  const dispatch = useDispatch();
  const { users, loading, error, totalUsers } = useSelector((state) => state.admin);
  
  const [filters, setFilters] = useState({
    search: '',
    role: '',
    status: '',
    sortBy: 'createdAt',
    sortOrder: 'desc',
  });
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
  });

  useEffect(() => {
    dispatch(fetchUsers({
      ...filters,
      ...pagination,
    }));
  }, [dispatch, filters, pagination]);

  const handleFilterChange = (newFilters) => {
    setFilters({ ...filters, ...newFilters });
    setPagination({ ...pagination, page: 1 }); // Reset to first page on filter
  };

  const handlePageChange = (newPage) => {
    setPagination({ ...pagination, page: newPage });
  };

  const handleRoleChange = (userId, newRole) => {
    dispatch(updateUserRole({ userId, role: newRole }));
  };

  const handleDeleteUser = (userId) => {
    if (window.confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      dispatch(deleteUser(userId));
    }
  };

  if (loading && !users.length) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Spinner size="lg" />
      </div>
    );
  }

  return (
    <>
      <Helmet>
        <title>User Management - FinTrack Admin</title>
        <meta name="description" content="Manage platform users, roles, and permissions." />
      </Helmet>

      <div className="space-y-6">
        {/* Page Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <FiUsers className="w-6 h-6" />
              User Management
            </h1>
            <p className="text-gray-600 dark:text-gray-400 mt-1">
              Manage all users on the platform
            </p>
          </div>
          <div className="text-sm text-gray-500 dark:text-gray-400">
            Total Users: {totalUsers || users.length}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-600 dark:text-red-400">{error}</p>
            <button
              onClick={() => dispatch(fetchUsers({ ...filters, ...pagination }))}
              className="mt-2 text-sm text-red-700 dark:text-red-300 underline hover:no-underline"
            >
              Try again
            </button>
          </div>
        )}

        {/* Filters */}
        <UserFilters 
          filters={filters} 
          onFilterChange={handleFilterChange} 
        />

        {/* User Table */}
        <UserTable
          users={users}
          loading={loading}
          pagination={pagination}
          totalUsers={totalUsers}
          onPageChange={handlePageChange}
          onRoleChange={handleRoleChange}
          onDeleteUser={handleDeleteUser}
        />
      </div>
    </>
  );
};

export default AdminUsersPage;