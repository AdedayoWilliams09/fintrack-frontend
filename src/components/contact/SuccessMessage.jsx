// FILE: frontend/src/components/contact/SuccessMessage.jsx

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiArrowRight } from 'react-icons/fi';
import Button from '../common/Button';

/**
 *  Success Message Component
 * 
 *  Child Explanation:
 * "This is like a gold star you get when you finish something.
 * It shows a big checkmark and says 'Thank you! Your message was sent.'
 * to let you know everything worked."
 * 
 *  Technical Explanation:
 * "Displays a success message after form submission with checkmark animation and next steps."
 */
const SuccessMessage = ({ referenceNumber, onReset }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, type: 'spring' }}
      className="text-center py-8 px-4"
    >
      {/* Checkmark Animation */}
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 0.2, type: 'spring', stiffness: 200 }}
        className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
      >
        <FiCheckCircle className="w-10 h-10 text-green-500" />
      </motion.div>

      {/* Heading */}
      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
        Thank You!
      </h3>
      <p className="text-lg text-gray-600 dark:text-gray-300 mb-1">
        Your message has been sent successfully
      </p>

      {/* Reference Number */}
      {referenceNumber && (
        <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
          Reference #: {referenceNumber}
        </p>
      )}

      {/* Next Steps */}
      <div className="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
        <p>✅ We'll get back to you within 24 hours</p>
        <p>📧 A confirmation email has been sent to your inbox</p>
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Button variant="primary" onClick={onReset}>
          Send Another Message
        </Button>
        <Link to="/faq">
          <Button variant="outline">
            Browse FAQ
            <FiArrowRight className="ml-2 inline-block" />
          </Button>
        </Link>
      </div>
    </motion.div>
  );
};

export default SuccessMessage;