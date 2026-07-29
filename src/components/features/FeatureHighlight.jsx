// FILE: frontend/src/components/features/FeatureHighlight.jsx

import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

/**
 *  Feature Highlight Component
 * 
 *  Child Explanation:
 * "This is like a big poster that shows off one of the best features of the app.
 * It has a picture, a title, a description, and a list of benefits.
 * Sometimes the picture is on the left, sometimes on the right - like a flip book!"
 * 
 *  Technical Explanation:
 * "A detailed feature showcase component with alternating image/text layout.
 * Used to highlight key features with visual examples and benefit lists."
 */
const FeatureHighlight = ({
  icon,
  title,
  description,
  benefits = [],
  image,
  imageAlt = 'Feature screenshot',
  reverse = false,
  delay = 0,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay }}
      viewport={{ once: true }}
      className={`flex flex-col ${
        reverse ? 'lg:flex-row-reverse' : 'lg:flex-row'
      } gap-8 lg:gap-12 items-center py-8`}
    >
      {/*  Text Content */}
      <div className="flex-1 space-y-4">
        {/* Icon */}
        <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400">
          {icon}
        </div>
        
        {/* Title */}
        <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
          {title}
        </h3>
        
        {/* Description */}
        <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
          {description}
        </p>
        
        {/* Benefits List */}
        {benefits.length > 0 && (
          <ul className="space-y-2">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start">
                <FiCheck className="w-5 h-5 text-green-500 mt-0.5 shrink-0 mr-3" />
                <span className="text-gray-700 dark:text-gray-300">
                  {benefit}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/*  Image */}
      <div className="flex-1 w-full">
        <div className="relative rounded-xl overflow-hidden shadow-xl border border-gray-200 dark:border-gray-700">
          <img
            src={image}
            alt={imageAlt}
            className="w-full h-auto"
            loading="lazy"
          />
          {/* Decorative glow */}
          <div className="absolute -top-20 -right-20 w-40 h-40 bg-blue-500 rounded-full opacity-10 blur-3xl"></div>
        </div>
      </div>
    </motion.div>
  );
};

export default FeatureHighlight;