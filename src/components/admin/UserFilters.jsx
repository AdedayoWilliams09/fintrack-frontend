// FILE: frontend/src/components/admin/UserFilters.jsx
// CREATED: New file

import React, { useState } from 'react';
import { FiSearch, FiX, FiFilter } from 'react-icons/fi';

/**
 * UserFilters Component
 * 
 * Child Explanation:
 * "This is like a magnifying glass and a sieve. It helps admins find
 * specific users by searching, filtering by role, or filtering by status."
 * 
 * Technical Explanation:
 * "Filter bar for user management with search input and dropdown filters.
 * Supports search by name/email, role filter, and status filter."
 */
const UserFilters = ({ filters, onFilterChange }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSearchChange = (e) => {
    onFilterChange({ search: e.target.value });
  };

  const handleRoleChange = (e) => {
    onFilterChange({ role: e.target.value });
  };

  const handleStatusChange = (e) => {
    onFilterChange({ status: e.target.value });
  };

  const clearFilters = () => {
    onFilterChange({
      search: '',
      role: '',
      status: '',
    });
  };

  const hasActiveFilters = filters.search || filters.role || filters.status;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      {/* Search Bar - Always Visible */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            value={filters.search}
            onChange={handleSearchChange}
            placeholder="Search by name or email..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:text-white"
            aria-label="Search users"
          />
        </div>

        <div className="flex gap-2">
          {/* Filter Toggle Button (Mobile) */}
          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="sm:hidden px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center gap-2 text-gray-700 dark:text-gray-300"
            aria-label="Toggle filters"
          >
            <FiFilter className="w-4 h-4" />
            Filters
            {hasActiveFilters && (
              <span className="w-2 h-2 bg-purple-500 rounded-full"></span>
            )}
          </button>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={clearFilters}
              className="px-4 py-2 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 flex items-center gap-1"
            >
              <FiX className="w-4 h-4" />
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Expanded Filters */}
      <div className={`mt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 ${isExpanded ? 'block' : 'hidden sm:grid'}`}>
        {/* Role Filter */}
        <div>
          <label htmlFor="roleFilter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Role
          </label>
          <select
            id="roleFilter"
            value={filters.role}
            onChange={handleRoleChange}
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:text-white"
          >
            <option value="">All Roles</option>
            <option value="user">User</option>
            <option value="admin">Admin</option>
            <option value="moderator">Moderator</option>
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label htmlFor="statusFilter" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
            Status
          </label>
          <select
            id="statusFilter"
            value={filters.status}
            onChange={handleStatusChange}
            className="w-full px-3 py-2 bg-gray-50 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent dark:text-white"
          >
            <option value="">All Status</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>
      </div>

      {/* Active Filters Display */}
      {hasActiveFilters && (
        <div className="mt-3 flex flex-wrap gap-2">
          {filters.search && (
            <span className="inline-flex items-center px-2 py-1 bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 text-xs rounded-full">
              Search: {filters.search}
              <button
                onClick={() => onFilterChange({ search: '' })}
                className="ml-1 hover:text-purple-900 dark:hover:text-purple-100"
              >
                <FiX className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.role && (
            <span className="inline-flex items-center px-2 py-1 bg-blue-100 dark:bg-blue-900/50 text-blue-700 dark:text-blue-300 text-xs rounded-full">
              Role: {filters.role}
              <button
                onClick={() => onFilterChange({ role: '' })}
                className="ml-1 hover:text-blue-900 dark:hover:text-blue-100"
              >
                <FiX className="w-3 h-3" />
              </button>
            </span>
          )}
          {filters.status && (
            <span className="inline-flex items-center px-2 py-1 bg-green-100 dark:bg-green-900/50 text-green-700 dark:text-green-300 text-xs rounded-full">
              Status: {filters.status}
              <button
                onClick={() => onFilterChange({ status: '' })}
                className="ml-1 hover:text-green-900 dark:hover:text-green-100"
              >
                <FiX className="w-3 h-3" />
              </button>
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default UserFilters;