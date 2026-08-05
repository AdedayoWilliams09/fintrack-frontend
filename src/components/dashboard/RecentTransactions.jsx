// FILE: frontend/src/components/dashboard/RecentTransactions.jsx
// COMPLETE FIXED VERSION - Uses real Redux data

import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { FiArrowRight, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';
import { selectFilteredTransactions } from '../../store/transactionSlice';

const categoryColors = {
  food: 'bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400',
  transportation: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  shopping: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  entertainment: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
  utilities: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400',
  healthcare: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  education: 'bg-indigo-100 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400',
  salary: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  investment: 'bg-teal-100 dark:bg-teal-900/30 text-teal-600 dark:text-teal-400',
  gift: 'bg-pink-100 dark:bg-pink-900/30 text-pink-600 dark:text-pink-400',
  rent: 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400',
  default: 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400',
};

const RecentTransactions = () => {
  // 👈 Get REAL transactions from Redux
  const allTransactions = useSelector(selectFilteredTransactions);
  
  // 👈 Get only the 5 most recent transactions
  const recentTransactions = allTransactions
    .slice(0, 5)
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  // Get currency symbol from localStorage
  const getCurrencySymbol = () => {
    const onboarding = localStorage.getItem('onboardingData');
    if (onboarding) {
      const data = JSON.parse(onboarding);
      const symbols = {
        'USD': '$',
        'EUR': '€',
        'GBP': '£',
        'NGN': '₦',
        'KES': 'KSh',
        'ZAR': 'R',
        'CAD': 'CA$',
        'AUD': 'AU$',
        'JPY': '¥',
        'INR': '₹',
      };
      return symbols[data.profile?.currency] || '$';
    }
    return '$';
  };

  // Format currency
  const formatCurrency = (amount) => {
    const symbol = getCurrencySymbol();
    const formatted = Number(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${symbol}${formatted}`;
  };

  const getCategoryColor = (category) => {
    return categoryColors[category] || categoryColors.default;
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Recent Transactions
        </h3>
        <Link 
          to="/transactions" 
          className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          View All
          <FiArrowRight className="ml-1 w-4 h-4" />
        </Link>
      </div>

      <div className="divide-y divide-gray-100 dark:divide-gray-700">
        {recentTransactions.length === 0 ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            No transactions yet. Start tracking your finances!
          </div>
        ) : (
          recentTransactions.map((transaction, index) => {
            const isIncome = transaction.type === 'income';
            const colorClass = getCategoryColor(transaction.category);
            
            return (
              <motion.div
                key={transaction.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors cursor-pointer"
              >
                <div className="flex items-center space-x-3">
                  <div className={`p-2 rounded-lg ${colorClass}`}>
                    {isIncome ? (
                      <FiTrendingUp className="w-4 h-4" />
                    ) : (
                      <FiTrendingDown className="w-4 h-4" />
                    )}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-900 dark:text-white">
                      {transaction.description}
                    </p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">
                      {format(new Date(transaction.date), 'MMM d, yyyy')} • {transaction.category}
                    </p>
                  </div>
                </div>
                <p className={`text-sm font-semibold ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
                </p>
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default RecentTransactions;