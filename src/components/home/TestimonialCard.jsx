// FILE: frontend/src/components/home/TestimonialCard.jsx

import { motion } from 'framer-motion';
import { FiStar } from 'react-icons/fi';

/**
 *  Testimonial Card Component
 * 
 *  Child Explanation:
 * "This is like a review card from a happy customer. It shows their face,
 * what they said, and stars to show how much they liked the product."
 * 
 *  Technical Explanation:
 * "A reusable testimonial card with avatar, quote, rating, and user info."
 */
const TestimonialCard = ({ 
  name, 
  role, 
  quote, 
  rating = 5, 
  avatar, 
  delay = 0 
}) => {
  // Generate star rating
  const renderStars = () => {
    return Array.from({ length: 5 }, (_, i) => (
      <FiStar
        key={i}
        className={`w-4 h-4 ${
          i < rating ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300 dark:text-gray-600'
        }`}
      />
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg border border-gray-100 dark:border-gray-700"
    >
      {/*  Rating */}
      <div className="flex mb-4">
        {renderStars()}
      </div>

      {/*  Quote */}
      <p className="text-gray-700 dark:text-gray-300 text-sm leading-relaxed mb-4">
        "{quote}"
      </p>

      {/* 👤 User Info */}
      <div className="flex items-center">
        <img
          src={avatar}
          alt={name}
          className="w-10 h-10 rounded-full object-cover mr-3"
          loading="lazy"
        />
        <div>
          <p className="font-medium text-gray-900 dark:text-white text-sm">
            {name}
          </p>
          <p className="text-gray-500 dark:text-gray-400 text-xs">
            {role}
          </p>
        </div>
      </div>
    </motion.div>
  );
};

export default TestimonialCard;