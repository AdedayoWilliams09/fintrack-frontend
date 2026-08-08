// FILE: frontend/src/components/admin/AdminStatCard.jsx
// CREATE THIS NEW FILE

import { motion } from "framer-motion";

/**
 * AdminStatCard Component
 * 
 * Child Explanation:
 * "This is a special stat card just for the admin dashboard.
 * It shows numbers differently - some with $, some without."
 * 
 * Technical Explanation:
 * "Admin-specific stat card that supports different format types:
 * 'number' - plain numbers with commas (for user counts)
 * 'currency' - $ with 2 decimals (for revenue)
 * 'percentage' - numbers with % sign"
 */
const AdminStatCard = ({
  title,
  amount,
  icon,
  trend,
  trendLabel,
  color = "blue",
  delay = 0,
  onClick,
  formatType = 'number', // Default: 'number' for admin
  currencySymbol = '$',
}) => {
  const colorClasses = {
    blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
    green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
    red: "bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400",
    purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
    yellow: "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400",
  };

  const formattedAmount = () => {
    // Handle percentage
    if (formatType === 'percentage') {
      return `${amount}%`;
    }
    
    // Handle currency (with $ and 2 decimals)
    if (formatType === 'currency') {
      const formattedNumber = Number(amount).toLocaleString('en-US', {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      });
      return `${currencySymbol}${formattedNumber}`;
    }
    
    // Handle plain number (default for admin)
    return Number(amount).toLocaleString('en-US');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className={`bg-white dark:bg-gray-800 rounded-lg p-3 md:p-4 shadow hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 cursor-pointer`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </p>
          <p className="text-lg md:text-2xl font-bold text-gray-900 dark:text-white mt-0.5 md:mt-1">
            {formattedAmount()}
          </p>
        </div>
        <div className={`p-2 md:p-3 rounded-lg ${colorClasses[color]}`}>
          {icon}
        </div>
      </div>
      {trend !== undefined && trend !== null && (
        <div className="mt-2 md:mt-3 flex items-center space-x-1">
          <span
            className={`text-xs md:text-sm font-medium ${trend > 0 ? "text-green-500" : "text-red-500"}`}
          >
            {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
          </span>
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {trendLabel || "vs last month"}
          </span>
        </div>
      )}
    </motion.div>
  );
};

export default AdminStatCard;