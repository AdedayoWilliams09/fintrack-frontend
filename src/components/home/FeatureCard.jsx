// FILE: frontend/src/components/home/FeatureCard.jsx

import { motion } from 'framer-motion';

/**
 *  Feature Card Component
 * 
 *  Child Explanation:
 * "A feature card is like a tiny billboard that shows one cool thing your app can do.
 * It has a picture (icon), a big title, and a description explaining what it does."
 * 
 *  Technical Explanation:
 * "A reusable feature card component with icon, title, description, and hover animations."
 */
const FeatureCard = ({ icon, title, description, delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      whileHover={{ y: -8 }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700"
    >
      {/*  Icon */}
      <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center mb-4 text-blue-600 dark:text-blue-400">
        {icon}
      </div>
      
      {/*  Content */}
      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
        {title}
      </h3>
      <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
        {description}
      </p>
    </motion.div>
  );
};

export default FeatureCard;