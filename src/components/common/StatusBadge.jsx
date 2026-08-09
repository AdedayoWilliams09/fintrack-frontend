// FILE: frontend/src/components/common/StatusBadge.jsx
// CREATED: New file

import React from 'react';

/**
 * StatusBadge Component
 * 
 * Child Explanation:
 * "This is like a colored sticker that tells you if a user is active,
 * inactive, or suspended."
 * 
 * Technical Explanation:
 * "A reusable badge component for displaying user status with appropriate colors."
 */
const StatusBadge = ({ status, size = 'sm' }) => {
  const statusConfig = {
    active: {
      label: 'Active',
      className: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      dotColor: 'bg-green-500',
    },
    inactive: {
      label: 'Inactive',
      className: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
      dotColor: 'bg-gray-500',
    },
    suspended: {
      label: 'Suspended',
      className: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
      dotColor: 'bg-red-500',
    },
    pending: {
      label: 'Pending',
      className: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
      dotColor: 'bg-yellow-500',
    },
  };

  const config = statusConfig[status] || statusConfig.inactive;
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-3 py-1 text-sm',
    lg: 'px-4 py-1.5 text-base',
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full font-medium ${sizeClasses[size]} ${config.className}`}>
      <span className={`w-1.5 h-1.5 rounded-full ${config.dotColor}`}></span>
      {config.label}
    </span>
  );
};

export default StatusBadge;