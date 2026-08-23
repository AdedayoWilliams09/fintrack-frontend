// FILE: frontend/src/components/dashboard/StatCard.jsx
// COMPLETE FIX - No ellipses, icons properly inside box

import { motion } from "framer-motion";

const StatCard = ({
  title,
  amount,
  icon,
  trend,
  trendLabel,
  color = "blue",
  delay = 0,
  onClick,
  isPercentage = false,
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
    if (isPercentage) {
      return `${amount}%`;
    }
    const formattedNumber = Number(amount).toLocaleString('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    });
    return `${currencySymbol}${formattedNumber}`;
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-lg p-3 md:p-4 shadow hover:shadow-lg transition-all duration-300 border border-gray-100 dark:border-gray-700 cursor-pointer"
    >
      {/* ✅ FIXED: Simple flex layout - no overflow, no truncation */}
      <div className="flex flex-col gap-1 md:gap-2">
        {/* ✅ Row 1: Title and Icon - properly aligned */}
        <div className="flex items-center justify-between w-full">
          <span className="text-xs md:text-sm font-medium text-gray-500 dark:text-gray-400">
            {title}
          </span>
          <div className={`p-2 md:p-2.5 rounded-lg ${colorClasses[color]} flex-shrink-0`}>
            {icon}
          </div>
        </div>

        {/* ✅ Row 2: Amount - FULL value, NO ellipsis */}
        <div className="flex items-end justify-between w-full">
          <span className="text-base sm:text-lg md:text-xl lg:text-2xl font-bold text-gray-900 dark:text-white">
            {formattedAmount()}
          </span>
          
          {/* Trend indicator - aligned right */}
          {trend !== undefined && trend !== null && trend !== 0 && (
            <div className="flex flex-col items-end flex-shrink-0 ml-2">
              <span
                className={`text-xs font-medium ${
                  trend > 0 ? "text-green-500" : "text-red-500"
                }`}
              >
                {trend > 0 ? "↑" : "↓"} {Math.abs(trend)}%
              </span>
              {trendLabel && (
                <span className="text-[10px] text-gray-500 dark:text-gray-400 whitespace-nowrap">
                  {trendLabel}
                </span>
              )}
            </div>
          )}
        </div>

        {/* ✅ Spacer to maintain height when no trend */}
        {(!trend || trend === 0) && (
          <div className="h-6 md:h-7"></div>
        )}
      </div>
    </motion.div>
  );
};

export default StatCard;