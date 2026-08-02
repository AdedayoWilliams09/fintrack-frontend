// FILE: frontend/src/components/dashboard/QuickActions.jsx
// COMPLETE FIXED VERSION

import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiPlusCircle, 
  FiMinusCircle, 
  FiPieChart, 
  FiDownload
} from 'react-icons/fi';

const actions = [
  { 
    label: 'Add Income', 
    icon: FiPlusCircle, 
    path: '/transactions/add',
    color: 'text-green-500 dark:text-green-400 bg-green-50 dark:bg-green-900/20'
  },
  { 
    label: 'Add Expense', 
    icon: FiMinusCircle, 
    path: '/transactions/add',
    color: 'text-red-500 dark:text-red-400 bg-red-50 dark:bg-red-900/20'
  },
  { 
    label: 'View Reports', 
    icon: FiPieChart, 
    path: '/reports',
    color: 'text-blue-500 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/20'
  },
  { 
    label: 'Export Data', 
    icon: FiDownload, 
    path: '/reports/export',
    color: 'text-purple-500 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20'
  },
];

const QuickActions = () => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="p-6 border-b border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Quick Actions
        </h3>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-2 md:grid-cols-2 gap-4">
          {actions.map((action, index) => {
            const Icon = action.icon;
            
            return (
              <motion.div
                key={action.label}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                whileHover={{ y: -4 }}
              >
                <Link
                  to={action.path}
                  className="flex flex-col items-center p-4 rounded-lg bg-gray-50 dark:bg-gray-700/50 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors min-h-[100px]"
                >
                  <div className={`p-3 rounded-lg ${action.color}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="mt-2 text-sm font-medium text-gray-700 dark:text-gray-300 text-center">
                    {action.label}
                  </span>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default QuickActions;