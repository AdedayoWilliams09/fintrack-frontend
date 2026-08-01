// FILE: frontend/src/components/onboarding/ProgressIndicator.jsx

import { motion } from 'framer-motion';
import { FiCheck } from 'react-icons/fi';

/**
 *  Progress Indicator Component
 * 
 *  Child Explanation:
 * "This is like a map that shows how far along you are in the onboarding journey.
 * Each dot represents a step, and the line between them shows your progress."
 * 
 *  Technical Explanation:
 * "A visual progress indicator showing the current step in a multi-step flow."
 */
const ProgressIndicator = ({ steps, currentStep }) => {
  return (
    <div className="w-full max-w-2xl mx-auto px-4 py-6">
      <div className="flex items-center justify-between relative">
        {/* Progress Line (Background) */}
        <div className="absolute left-0 right-0 top-1/2 transform -translate-y-1/2 h-0.5 bg-gray-200 dark:bg-gray-700">
          {/* Progress Line (Active) */}
          <motion.div
            className="h-full bg-blue-600 dark:bg-blue-400"
            initial={{ width: '0%' }}
            animate={{ 
              width: `${((currentStep) / (steps.length - 1)) * 100}%` 
            }}
            transition={{ duration: 0.5, ease: 'easeInOut' }}
          />
        </div>

        {/* Step Indicators */}
        {steps.map((step, index) => {
          const isActive = index <= currentStep;
          const isCompleted = index < currentStep;
          const isCurrent = index === currentStep;

          return (
            <div key={index} className="relative flex flex-col items-center z-10">
              {/* Step Circle */}
              <motion.div
                className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-colors ${
                  isActive
                    ? 'border-blue-600 dark:border-blue-400 bg-blue-600 dark:bg-blue-400 text-white'
                    : 'border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-400 dark:text-gray-500'
                }`}
                initial={{ scale: 1 }}
                animate={{ 
                  scale: isCurrent ? 1.1 : 1,
                  transition: { duration: 0.3 }
                }}
              >
                {isCompleted ? (
                  <FiCheck className="w-5 h-5" />
                ) : (
                  <span className="text-sm font-semibold">{index + 1}</span>
                )}
              </motion.div>

              {/* Step Label */}
              <div className="mt-2 text-center">
                <p className={`text-xs font-medium ${
                  isActive 
                    ? 'text-gray-900 dark:text-white' 
                    : 'text-gray-400 dark:text-gray-500'
                }`}>
                  {step.label}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProgressIndicator;