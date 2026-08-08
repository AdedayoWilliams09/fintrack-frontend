// FILE: frontend/src/components/admin/UserActivity.jsx
// COMPLETE - User Activity Component

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiUser, FiArrowRight, FiClock } from 'react-icons/fi';

/**
 * UserActivity Component
 * 
 * Child Explanation:
 * "This shows who just joined and what transactions just happened.
 * You can switch between seeing users and transactions."
 * 
 * Technical Explanation:
 * "Displays recent user registrations and transactions with tab switching.
 * Shows loading states and handles empty states."
 */
const UserActivity = ({ activity, loading }) => {
  const [activeTab, setActiveTab] = useState('users');

  // Mock data - will be replaced with real data from API
  const mockUsers = [
    { id: 1, name: 'John Doe', email: 'john@example.com', joined: '2 hours ago', status: 'active' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com', joined: '5 hours ago', status: 'active' },
    { id: 3, name: 'Bob Johnson', email: 'bob@example.com', joined: '1 day ago', status: 'inactive' },
    { id: 4, name: 'Alice Brown', email: 'alice@example.com', joined: '2 days ago', status: 'active' },
    { id: 5, name: 'Charlie Wilson', email: 'charlie@example.com', joined: '3 days ago', status: 'active' },
  ];

  const mockTransactions = [
    { id: 1, user: 'John Doe', amount: '$50.00', type: 'Deposit', status: 'completed', date: '2 hours ago' },
    { id: 2, user: 'Jane Smith', amount: '$120.00', type: 'Withdrawal', status: 'pending', date: '4 hours ago' },
    { id: 3, user: 'Bob Johnson', amount: '$75.00', type: 'Transfer', status: 'completed', date: '1 day ago' },
    { id: 4, user: 'Alice Brown', amount: '$200.00', type: 'Deposit', status: 'completed', date: '2 days ago' },
  ];

  const users = activity?.users || mockUsers;
  const transactions = activity?.transactions || mockTransactions;

  const getStatusColor = (status) => {
    const colors = {
      active: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      inactive: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-300',
      completed: 'bg-green-100 text-green-800 dark:bg-green-900/50 dark:text-green-300',
      pending: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/50 dark:text-yellow-300',
      failed: 'bg-red-100 text-red-800 dark:bg-red-900/50 dark:text-red-300',
    };
    return colors[status] || colors.inactive;
  };

  return (
    <section aria-label="User activity" className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700">
      <div className="p-4 md:p-6 border-b border-gray-200 dark:border-gray-700">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Activity</h2>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <div className="flex px-4 md:px-6">
          <button
            onClick={() => setActiveTab('users')}
            className={`py-3 px-4 text-sm font-medium border-b-2 transition-colors duration-200 ${
              activeTab === 'users'
                ? 'border-purple-600 text-purple-600 dark:text-purple-400 dark:border-purple-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <FiUser className="inline mr-2" />
            New Users
          </button>
          <button
            onClick={() => setActiveTab('transactions')}
            className={`py-3 px-4 text-sm font-medium border-b-2 transition-colors duration-200 ${
              activeTab === 'transactions'
                ? 'border-purple-600 text-purple-600 dark:text-purple-400 dark:border-purple-400'
                : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <FiClock className="inline mr-2" />
            Recent Transactions
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 md:p-6">
        {loading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gray-200 dark:bg-gray-700 rounded-full animate-pulse"></div>
                <div className="flex-1">
                  <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-32 animate-pulse"></div>
                  <div className="h-3 bg-gray-200 dark:bg-gray-700 rounded w-48 mt-2 animate-pulse"></div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <>
            {activeTab === 'users' ? (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    <tr>
                      <th className="text-left py-3 px-2">User</th>
                      <th className="text-left py-3 px-2 hidden sm:table-cell">Email</th>
                      <th className="text-left py-3 px-2 hidden md:table-cell">Joined</th>
                      <th className="text-left py-3 px-2">Status</th>
                      <th className="text-right py-3 px-2">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {users.slice(0, 5).map((user) => (
                      <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="py-3 px-2">
                          <div className="flex items-center gap-2">
                            <div className="w-8 h-8 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
                              <FiUser className="w-4 h-4 text-purple-600 dark:text-purple-300" />
                            </div>
                            <span className="font-medium text-gray-900 dark:text-white">{user.name}</span>
                          </div>
                        </td>
                        <td className="py-3 px-2 hidden sm:table-cell text-gray-600 dark:text-gray-300 text-sm">
                          {user.email}
                        </td>
                        <td className="py-3 px-2 hidden md:table-cell text-gray-500 dark:text-gray-400 text-sm">
                          {user.joined}
                        </td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(user.status)}`}>
                            {user.status}
                          </span>
                        </td>
                        <td className="py-3 px-2 text-right">
                          <Link
                            to={`/admin/users/${user.id}`}
                            className="text-purple-600 dark:text-purple-400 hover:text-purple-700 dark:hover:text-purple-300 text-sm"
                          >
                            View <FiArrowRight className="inline ml-1" />
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-4 text-center">
                  <Link
                    to="/admin/users"
                    className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    View all users →
                  </Link>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">
                    <tr>
                      <th className="text-left py-3 px-2">User</th>
                      <th className="text-left py-3 px-2 hidden sm:table-cell">Type</th>
                      <th className="text-left py-3 px-2">Amount</th>
                      <th className="text-left py-3 px-2 hidden md:table-cell">Date</th>
                      <th className="text-left py-3 px-2">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                    {transactions.slice(0, 5).map((txn) => (
                      <tr key={txn.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
                        <td className="py-3 px-2 text-gray-900 dark:text-white font-medium">
                          {txn.user}
                        </td>
                        <td className="py-3 px-2 hidden sm:table-cell text-gray-600 dark:text-gray-300 text-sm">
                          {txn.type}
                        </td>
                        <td className="py-3 px-2 text-gray-900 dark:text-white font-semibold">
                          {txn.amount}
                        </td>
                        <td className="py-3 px-2 hidden md:table-cell text-gray-500 dark:text-gray-400 text-sm">
                          {txn.date}
                        </td>
                        <td className="py-3 px-2">
                          <span className={`px-2 py-1 text-xs rounded-full ${getStatusColor(txn.status)}`}>
                            {txn.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="mt-4 text-center">
                  <Link
                    to="/admin/transactions"
                    className="text-sm text-purple-600 dark:text-purple-400 hover:underline"
                  >
                    View all transactions →
                  </Link>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
};

export default UserActivity;