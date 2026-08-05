// FILE: frontend/src/components/savings/SavingsCard.jsx

import { motion } from 'framer-motion';
import { 
  FiEdit2, 
  FiTrash2, 
  FiPlus, 
  FiTarget, 
  FiTrendingUp,
  FiCheckCircle,
  FiClock
} from 'react-icons/fi';

const categoryLabels = {
  emergency: 'Emergency Fund',
  travel: 'Travel',
  shopping: 'Shopping',
  education: 'Education',
  health: 'Health',
  home: 'Home',
  car: 'Car',
  investment: 'Investment',
  other: 'Other',
};

const categoryColors = {
  emergency: 'bg-red-500',
  travel: 'bg-blue-500',
  shopping: 'bg-purple-500',
  education: 'bg-indigo-500',
  health: 'bg-green-500',
  home: 'bg-orange-500',
  car: 'bg-yellow-500',
  investment: 'bg-teal-500',
  other: 'bg-gray-500',
};

const categoryIcons = {
  emergency: <FiTarget className="w-4 h-4" />,
  travel: <FiTrendingUp className="w-4 h-4" />,
  shopping: <FiTrendingUp className="w-4 h-4" />,
  education: <FiTrendingUp className="w-4 h-4" />,
  health: <FiTrendingUp className="w-4 h-4" />,
  home: <FiTrendingUp className="w-4 h-4" />,
  car: <FiTrendingUp className="w-4 h-4" />,
  investment: <FiTrendingUp className="w-4 h-4" />,
  other: <FiTrendingUp className="w-4 h-4" />,
};

/**
 * 💳 Savings Card Component
 * 
 * 🧒 Child Explanation:
 * "This is like a progress tracker for your savings goal. It shows how much you want to save,
 * how much you've saved so far, and how close you are to reaching your goal."
 * 
 * 👨‍💻 Technical Explanation:
 * "A card component displaying savings goal progress with visual indicators and actions."
 */
const SavingsCard = ({ 
  goal, 
  onEdit, 
  onDelete, 
  onContribute, 
  currencySymbol = '$',
  delay = 0 
}) => {
  const { name, target, saved, deadline, category } = goal;
  
  const percentage = target > 0 ? Math.min((saved / target) * 100, 100) : 0;
  const remaining = target - saved;
  const isCompleted = saved >= target;
  const daysLeft = Math.ceil((new Date(deadline) - new Date()) / (1000 * 60 * 60 * 24));
  const isBehind = daysLeft < 0 || (percentage < 50 && daysLeft < 30);
  const isOnTrack = !isCompleted && !isBehind;
  
  const getStatusColor = () => {
    if (isCompleted) return 'text-green-500 dark:text-green-400';
    if (isBehind) return 'text-red-500 dark:text-red-400';
    return 'text-blue-500 dark:text-blue-400';
  };

  const getStatusLabel = () => {
    if (isCompleted) return 'Completed 🎉';
    if (isBehind) return 'Behind Schedule';
    return 'On Track';
  };

  const getProgressColor = () => {
    if (isCompleted) return 'bg-green-500';
    if (isBehind) return 'bg-red-500';
    return 'bg-blue-500';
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
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white truncate">
            {name}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => onContribute(goal)}
            className="p-1.5 text-gray-400 hover:text-green-600 dark:hover:text-green-400 transition-colors"
            aria-label="Add contribution"
          >
            <FiPlus className="w-4 h-4" />
          </button>
          <button
            onClick={() => onEdit(goal)}
            className="p-1.5 text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            aria-label="Edit goal"
          >
            <FiEdit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(goal.id)}
            className="p-1.5 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
            aria-label="Delete goal"
          >
            <FiTrash2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category */}
      <p className="text-xs text-gray-500 dark:text-gray-400 mb-2">
        {categoryLabel}
      </p>

      {/* Amounts */}
      <div className="grid grid-cols-3 gap-2 mb-3">
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Target</p>
          <p className="text-sm font-semibold text-gray-900 dark:text-white">
            {currencySymbol}{target.toFixed(0)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Saved</p>
          <p className="text-sm font-semibold text-green-600 dark:text-green-400">
            {currencySymbol}{saved.toFixed(0)}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-500 dark:text-gray-400">Remaining</p>
          <p className={`text-sm font-semibold ${remaining > 0 ? 'text-gray-900 dark:text-white' : 'text-green-600 dark:text-green-400'}`}>
            {currencySymbol}{Math.abs(remaining).toFixed(0)}
            {remaining <= 0 && ' ✅'}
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

      {/* Status & Deadline */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className={`text-xs font-medium ${getStatusColor()}`}>
            {getStatusLabel()}
          </span>
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {percentage.toFixed(0)}% complete
          </span>
        </div>
        <div className="flex items-center gap-1">
          <FiClock className="w-3 h-3 text-gray-400" />
          <span className="text-xs text-gray-400 dark:text-gray-500">
            {daysLeft > 0 ? `${daysLeft} days left` : 'Past deadline'}
          </span>
        </div>
      </div>
    </motion.div>
  );
};

export default SavingsCard;