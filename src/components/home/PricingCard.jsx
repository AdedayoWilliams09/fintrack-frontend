// FILE: frontend/src/components/home/PricingCard.jsx



import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';
import Button from '../common/Button';

/**
 *  Pricing Card Component
 * 
 *  Child Explanation:
 * "A pricing card is like a menu that shows different plans.
 * Each plan has a name, a price, a list of what you get, and a button to buy it."
 * 
 *  Technical Explanation:
 * "A reusable pricing card component that displays a tier with features and CTA."
 */
const PricingCard = ({
  name,
  price,
  currency = '$',
  period = '/month',
  features = [],
  ctaText = 'Get Started',
  ctaLink = '/register',
  popular = false,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className={`relative bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border ${
        popular 
          ? 'border-blue-500 dark:border-blue-400 ring-2 ring-blue-500 dark:ring-blue-400' 
          : 'border-gray-200 dark:border-gray-700'
      }`}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-blue-600 text-white text-xs font-semibold px-4 py-1 rounded-full">
          Most Popular
        </div>
      )}
      
      {/* 📝 Content */}
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
          {name}
        </h3>
        <div className="flex items-baseline justify-center">
          <span className="text-3xl font-bold text-gray-900 dark:text-white">
            {currency}{price}
          </span>
          <span className="text-gray-500 dark:text-gray-400 ml-1">
            {period}
          </span>
        </div>
      </div>

      {/* ✅ Features List */}
      <ul className="space-y-3 mb-6">
        {features.map((feature, index) => (
          <li key={index} className="flex items-start">
            <FiCheck className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0 mr-3" />
            <span className="text-gray-600 dark:text-gray-300 text-sm">
              {feature}
            </span>
          </li>
        ))}
      </ul>

      {/* 🎯 CTA Button */}
      <Button
        variant={popular ? 'primary' : 'outline'}
        fullWidth
        onClick={() => window.location.href = ctaLink}
      >
        {ctaText}
      </Button>
    </motion.div>
  );
};

export default PricingCard;