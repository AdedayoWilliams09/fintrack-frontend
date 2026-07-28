// FILE: frontend/src/components/home/StatCard.jsx

import { motion } from 'framer-motion';
import CountUp from './CountUp';

/**
 *  Stat Card Component
 * 
 *  Child Explanation:
 * "A stat card shows important numbers that prove how great the app is.
 * Like '10,000 users' or '50 million transactions tracked.'"
 * 
 *  Technical Explanation:
 * "A reusable stat card that displays a number with animation and label."
 */
const StatCard = ({ number, label, suffix = '', prefix = '', delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="text-center"
    >
      <div className="text-3xl sm:text-4xl font-bold text-blue-600 dark:text-blue-400 mb-1">
        {prefix}
        <CountUp end={number} duration={2} />
        {suffix}
      </div>
      <div className="text-gray-600 dark:text-gray-400 text-sm">
        {label}
      </div>
    </motion.div>
  );
};

export default StatCard;