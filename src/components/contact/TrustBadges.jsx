// FILE: frontend/src/components/contact/TrustBadges.jsx


import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiLock, FiShield, FiCheckCircle, FiClock, FiStar } from 'react-icons/fi';

/**
 *  Trust Badges Component
 * 
 *  Child Explanation:
 * "Trust Badges are like safety badges that show your information is secure.
 * They show things like 'Your data is encrypted' to make you feel safe."
 * 
 *  Technical Explanation:
 * "Displays security and trust badges with icons and hover tooltips."
 */
const TrustBadges = ({ delay = 0 }) => {
  const [activeTooltip, setActiveTooltip] = useState(null);

  const badges = [
    {
      id: 'encryption',
      icon: FiLock,
      label: '256-bit SSL Encryption',
      description: 'All data transmitted between your browser and our servers is encrypted using industry-standard 256-bit SSL/TLS protocols.',
      color: 'blue',
    },
    {
      id: 'gdpr',
      icon: FiShield,
      label: 'GDPR Compliant',
      description: 'We fully comply with GDPR regulations. Your data privacy is protected and you have full control over your personal information.',
      color: 'green',
    },
    {
      id: 'privacy',
      icon: FiCheckCircle,
      label: 'Data Privacy Guaranteed',
      description: 'We never share your financial data with third parties. Your information stays private and secure.',
      color: 'purple',
    },
    {
      id: 'support',
      icon: FiClock,
      label: '24/7 Support Monitoring',
      description: 'Our support team monitors all inquiries around the clock. You\'ll always get a response.',
      color: 'orange',
    },
    {
      id: 'satisfaction',
      icon: FiStar,
      label: '98% Satisfaction Rate',
      description: '98% of our users report being satisfied with our support. We\'re committed to your success.',
      color: 'yellow',
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3"
    >
      {badges.map((badge) => {
        const Icon = badge.icon;
        const isActive = activeTooltip === badge.id;

        return (
          <div
            key={badge.id}
            className="relative"
            onMouseEnter={() => setActiveTooltip(badge.id)}
            onMouseLeave={() => setActiveTooltip(null)}
          >
            <div className="flex flex-col items-center p-3 bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-400 transition-colors duration-200">
              <Icon className={`w-6 h-6 text-${badge.color}-500 dark:text-${badge.color}-400`} />
              <span className="text-xs text-center text-gray-600 dark:text-gray-300 mt-1">
                {badge.label}
              </span>
            </div>

            {/* Tooltip */}
            {isActive && (
              <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 w-48 p-3 bg-gray-900 dark:bg-gray-700 text-white text-xs rounded-lg shadow-lg z-10">
                <p>{badge.description}</p>
                <div className="absolute -bottom-1 left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45"></div>
              </div>
            )}
          </div>
        );
      })}
    </motion.div>
  );
};

export default TrustBadges;