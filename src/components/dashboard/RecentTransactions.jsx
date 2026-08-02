// FILE: frontend/src/components/dashboard/RecentTransactions.jsx

import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import { FiArrowRight, FiTrendingUp, FiTrendingDown } from 'react-icons/fi';

/**
 *  Transaction Categories with Colors
 */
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

/**
 *  Demo Transactions Data
 */
const demoTransactions = [
  {
    id: 1,
    date: new Date(2026, 7, 1),
    description: 'Salary Deposit',
    amount: 4500,
    type: 'income',
    category: 'salary',
  },
  {
    id: 2,
    date: new Date(2026, 7, 2),
    description: 'Grocery Shopping',
    amount: 125.50,
    type: 'expense',
    category: 'food',
  },
  {
    id: 3,
    date: new Date(2026, 7, 3),
    description: 'Uber Ride',
    amount: 24.80,
    type: 'expense',
    category: 'transportation',
  },
  {
    id: 4,
    date: new Date(2026, 7, 5),
    description: 'Freelance Payment',
    amount: 750,
    type: 'income',
    category: 'investment',
  },
  {
    id: 5,
    date: new Date(2026, 7, 6),
    description: 'Netflix Subscription',
    amount: 15.99,
    type: 'expense',
    category: 'entertainment',
  },
];

/**
 *  Recent Transactions Component
 * 
 *  Child Explanation:
 * "This shows your most recent money moves. Each transaction shows the date,
 * what it was for, how much, and whether it was money coming in or going out."
 * 
 *  Technical Explanation:
 * "A list component that displays recent transactions with category colors and icons."
 */
const RecentTransactions = ({ transactions = demoTransactions }) => {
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
        {transactions.length === 0 ? (
          <div className="p-6 text-center text-gray-500 dark:text-gray-400">
            No recent transactions
          </div>
        ) : (
          transactions.map((transaction, index) => {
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
                      {format(transaction.date, 'MMM d, yyyy')} • {transaction.category}
                    </p>
                  </div>
                </div>
                <p className={`text-sm font-semibold ${isIncome ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                  {isIncome ? '+' : '-'}${transaction.amount.toFixed(2)}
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