// FILE: frontend/src/components/about/ValueCard.jsx

import { motion } from 'framer-motion';

/**
 *  Value Card Component
 * 
 *  Child Explanation:
 * "A Value Card is like a little poster that shows one of the company's core beliefs.
 * It has a picture, a title, and an explanation of what that value means."
 * 
 *  Technical Explanation:
 * "A reusable value card with icon, title, description, and hover animations."
 */
const ValueCard = ({ icon, title, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      whileHover={{ scale: 1.05 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700 text-center"
    >
      {/* Icon */}
      <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-600 dark:text-blue-400">
        {icon}
      </div>
      
      {/* Title */}
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      
      {/* Description */}
      <p className="text-gray-600 dark:text-gray-300 text-sm">
        {description}
      </p>
    </motion.div>
  );
};

export default ValueCard;