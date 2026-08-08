// FILE: frontend/src/components/support/SupportOption.jsx

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiArrowRight } from 'react-icons/fi';

/**
 *  Support Option Component
 * 
 *  Child Explanation:
 * "This is like a contact card that shows different ways to get help -
 * like email, chat, or reading articles."
 * 
 *  Technical Explanation:
 * "A card component displaying a support option with icon, title, description, and action."
 */
const SupportOption = ({ icon, title, description, action, actionText, delay = 0, to }) => {
  const Content = () => (
    <div className="flex items-start gap-4">
      {/* Icon */}
      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
        {icon}
      </div>
      
      {/* Content */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
          {title}
        </h3>
        <p className="text-sm text-gray-600 dark:text-gray-300">
          {description}
        </p>
        {action && (
          <button className="mt-2 text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1">
            {actionText || action}
            <FiArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
    >
      {to ? (
        <Link to={to} className="block">
          <Content />
        </Link>
      ) : (
        <Content />
      )}
    </motion.div>
  );
};

export default SupportOption;