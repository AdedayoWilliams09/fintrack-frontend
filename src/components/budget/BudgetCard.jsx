// FILE: frontend/src/components/budget/BudgetCard.jsx
// CREATED: New file

import React from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

const categoryLabels = {
  food: 'Food & Dining',
  transportation: 'Transportation',
  shopping: 'Shopping',
  entertainment: 'Entertainment',
  utilities: 'Utilities',
  healthcare: 'Healthcare',
  education: 'Education',
  rent: 'Rent & Housing',
  insurance: 'Insurance',
  other: 'Other',
};

const categoryColors = {
  food: 'bg-orange-500',
  transportation: 'bg-blue-500',
  shopping: 'bg-purple-500',
  entertainment: 'bg-pink-500',
  utilities: 'bg-yellow-500',
  healthcare: 'bg-red-500',
  education: 'bg-indigo-500',
  rent: 'bg-gray-500',
  insurance: 'bg-teal-500',
  other: 'bg-gray-400',
};

/**
 *  Budget Card Component
 * 
 *  Child Explanation:
 * "This is like a report card for each spending category. It shows how much you planned to spend,
 * how much you've actually spent, and how much you have left. The bar fills up as you spend."
 * 
 *  Technical Explanation:
 * "A card component displaying budget progress with visual indicators and actions."
 */
const BudgetCard = ({ budget, onEdit, onDelete, currencySymbol = '$', delay = 0 }) => {
  const { category, amount, spent, period } = budget;
  
  const percentage = amount > 0 ? Math.min((spent / amount) * 100, 100) : 0;
  const remaining = amount - spent;
  const isOverBudget = remaining < 0;
  const isWarning = percentage >= 70 && percentage < 100;
  const isOnTrack = percentage < 70;
  
  const getStatusColor = () => {
    if (isOverBudget) return 'text-red-500 dark:text-red-400';
    if (isWarning) return 'text-yellow-500 dark:text-yellow-400';
    return 'text-green-500 dark:text-green-400';
  };

  const getStatusLabel = () => {
    if (isOverBudget) return 'Over Budget';
    if (isWarning) return 'Warning';
    return 'On Track';
  };

  const getProgressColor = () => {
    if (isOverBudget) return 'bg-red-500';
    if (isWarning) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const colorClass = categoryColors[category] || categoryColors.other;
  const categoryLabel = categoryLabels[category] || category;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-3 h-3 rounded-full ${colorClass}`}></div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            {categoryLabel}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onEdit(budget)}
            className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            aria-label="Edit budget"
          >
            <FiEdit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(budget.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            aria-label="Delete budget"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Amounts */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Budget</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {currencySymbol}{amount.toFixed(0)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Spent</p>
          <p className="text-sm font-semibold text-red-600 dark:text-red-400">
            {currencySymbol}{spent.toFixed(0)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Remaining</p>
          <p className={`text-sm font-semibold ${isOverBudget ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
            {currencySymbol}{Math.abs(remaining).toFixed(0)}
            {isOverBudget && ' (Over)'}
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-2">
        <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(percentage, 100)}%` }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className={`h-full rounded-full ${getProgressColor()}`}
          />
        </div>
      </div>

      {/* Status */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium ${getStatusColor()}`}>
            {getStatusLabel()}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {percentage.toFixed(0)}% used
          </span>
        </div>
        <span className="text-xs text-gray-400 dark:text-gray-500 capitalize">
          {period}
        </span>
      </div>
    </motion.div>
  );
};

export default BudgetCard;