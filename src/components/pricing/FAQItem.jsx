// FILE: frontend/src/components/pricing/FAQItem.jsx


import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

/**
 *  FAQ Item Component
 * 
 *  Child Explanation:
 * "This is a question card. When you click on the question, the answer appears.
 * The little arrow points down when closed and up when open."
 * 
 *  Technical Explanation:
 * "An accordion item that toggles visibility of the answer with smooth animations."
 */
const FAQItem = ({ question, answer, delay = 0 }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay }}
      viewport={{ once: true }}
      className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden"
    >
      {/* Question Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-6 py-4 flex items-center justify-between bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors text-left min-h-[44px]"
        aria-expanded={isOpen}
      >
        <span className="text-base font-medium text-gray-900 dark:text-white">
          {question}
        </span>
        {isOpen ? (
          <FiChevronUp className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
        ) : (
          <FiChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400 flex-shrink-0" />
        )}
      </button>

      {/* Answer (expands/collapses) */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-6 py-4 bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-700">
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {answer}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

export default FAQItem;