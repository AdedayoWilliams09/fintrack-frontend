// FILE: frontend/src/components/support/SupportCategory.jsx

import { motion } from 'framer-motion';
import { FiChevronRight } from 'react-icons/fi';

/**
 * Support Category Component
 * 
 *  Child Explanation:
 * "This is like a topic card that shows different help categories.
 * Click on it to see articles about that topic."
 * 
 *  Technical Explanation:
 * "A card component displaying a support category with icon, title, and description."
 */
const SupportCategory = ({ icon, title, description, delay = 0, onClick }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -4 }}
      onClick={onClick}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700 cursor-pointer group"
    >
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          {/* Icon */}
          <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
            {icon}
          </div>
          
          {/* Content */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
              {title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              {description}
            </p>
          </div>
        </div>
        
        {/* Arrow */}
        <FiChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors flex-shrink-0 mt-2" />
      </div>
    </motion.div>
  );
};

export default SupportCategory;