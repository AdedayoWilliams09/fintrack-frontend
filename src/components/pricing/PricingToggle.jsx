// FILE: frontend/src/components/pricing/PricingToggle.jsx

import { motion } from 'framer-motion';

/**
 *  Pricing Toggle Component
 * 
 *  Child Explanation:
 * "This is like a switch that changes the price from 'per month' to 'per year'.
 * When you switch to yearly, you see a badge that says 'Save 20%' to show you're getting a discount."
 * 
 *  Technical Explanation:
 * "A toggle component that switches between monthly and yearly pricing modes.
 * Includes animation and a savings indicator for yearly plans."
 */
const PricingToggle = ({ isYearly, onToggle }) => {
  return (
    <div className="flex items-center justify-center gap-4">
      {/* Monthly Label */}
      <span 
        className={`text-sm font-medium transition-colors ${
          !isYearly ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'
        }`}
      >
        Monthly
      </span>

      {/* Toggle Switch */}
      <button
        onClick={onToggle}
        className="relative w-14 h-8 bg-gray-300 dark:bg-gray-600 rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900"
        role="switch"
        aria-checked={isYearly}
        aria-label="Toggle between monthly and yearly billing"
      >
        <motion.div
          className={`absolute top-1 w-6 h-6 bg-white rounded-full shadow-md transition-colors duration-300 ${
            isYearly ? 'left-7 bg-blue-600' : 'left-1'
          }`}
          animate={{ x: isYearly ? 24 : 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />
      </button>

      {/* Yearly Label with Savings Badge */}
      <div className="flex items-center gap-2">
        <span 
          className={`text-sm font-medium transition-colors ${
            isYearly ? 'text-gray-900 dark:text-white' : 'text-gray-400 dark:text-gray-500'
          }`}
        >
          Yearly
        </span>
        <span className="px-2 py-0.5 text-xs font-semibold text-green-700 dark:text-green-400 bg-green-100 dark:bg-green-900/30 rounded-full">
          Save 20%
        </span>
      </div>
    </div>
  );
};

export default PricingToggle;