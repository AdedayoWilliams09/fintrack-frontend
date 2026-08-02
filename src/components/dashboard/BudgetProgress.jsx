// FILE: frontend/src/components/dashboard/BudgetProgress.jsx

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

/**
 *  Demo Budget Data
 */
const demoBudgets = [
  { category: 'Food', spent: 450, budget: 600, color: 'bg-orange-500' },
  { category: 'Transportation', spent: 180, budget: 300, color: 'bg-blue-500' },
  { category: 'Entertainment', spent: 95, budget: 150, color: 'bg-pink-500' },
  { category: 'Shopping', spent: 320, budget: 400, color: 'bg-purple-500' },
];

/**
 *  Budget Progress Component
 * 
 *  Child Explanation:
 * "This shows how much of your budget you've used for each category.
 * The bar fills up as you spend money, so you can see if you're close to going over."
 * 
 *  Technical Explanation:
 * "A progress bar component showing budget usage per category with visual indicators."
 */
const BudgetProgress = ({ budgets = demoBudgets }) => {
  const getPercentage = (spent, budget) => {
    if (budget === 0) return 0;
    return Math.min((spent / budget) * 100, 100);
  };

  const getStatusColor = (percentage) => {
    if (percentage >= 90) return 'text-red-500 dark:text-red-400';
    if (percentage >= 70) return 'text-yellow-500 dark:text-yellow-400';
    return 'text-green-500 dark:text-green-400';
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700">
      <div className="flex items-center justify-between p-6 border-b border-gray-100 dark:border-gray-700">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
          Budget Progress
        </h3>
        <Link 
          to="/budget" 
          className="flex items-center text-sm text-blue-600 dark:text-blue-400 hover:underline"
        >
          View All
          <FiArrowRight className="ml-1 w-4 h-4" />
        </Link>
      </div>

      <div className="p-6 space-y-4">
        {budgets.length === 0 ? (
          <div className="text-center text-gray-500 dark:text-gray-400 py-4">
            No budgets set yet
          </div>
        ) : (
          budgets.map((budget, index) => {
            const percentage = getPercentage(budget.spent, budget.budget);
            const statusColor = getStatusColor(percentage);
            
            return (
              <motion.div
                key={budget.category}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.1 }}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                    {budget.category}
                  </span>
                  <span className={`text-sm font-medium ${statusColor}`}>
                    ${budget.spent.toFixed(0)} / ${budget.budget.toFixed(0)}
                  </span>
                </div>
                <div className="w-full h-2.5 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 0.8, delay: 0.1 }}
                    className={`h-full rounded-full ${budget.color}`}
                  />
                </div>
                {percentage >= 90 && (
                  <p className="text-xs text-red-500 dark:text-red-400 mt-1">
                    ⚠️ Near limit!
                  </p>
                )}
              </motion.div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default BudgetProgress;