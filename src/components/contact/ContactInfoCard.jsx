// FILE: frontend/src/components/contact/ContactInfoCard.jsx

import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  FiMail, 
  FiPhone, 
  FiMessageCircle, 
  FiBook,
  FiTwitter,
  FiGithub,
  FiLinkedin,
  FiYoutube,
  FiArrowRight
} from 'react-icons/fi';

/**
 *  Contact Info Card Component
 * 
 *  Child Explanation:
 * "These are like little business cards that show different ways to reach the company.
 * One card shows email, one shows phone, one shows chat hours, etc."
 * 
 *  Technical Explanation:
 * "A component that displays contact information in organized cards with icons and links."
 */
const ContactInfoCard = ({ delay = 0 }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
      className="space-y-4"
    >
      {/* Email Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
        <div className="flex items-start">
          <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center text-blue-600 dark:text-blue-400 flex-shrink-0">
            <FiMail className="w-5 h-5" />
          </div>
          <div className="ml-3 flex-1">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white">Email Us</h4>
            <a 
              href="mailto:support@fintrack.com" 
              className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              support@fintrack.com
            </a>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              We respond within 24 hours
            </p>
          </div>
        </div>
      </div>

      {/* Phone Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
        <div className="flex items-start">
          <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-lg flex items-center justify-center text-green-600 dark:text-green-400 flex-shrink-0">
            <FiPhone className="w-5 h-5" />
          </div>
          <div className="ml-3 flex-1">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white">Call Us</h4>
            <a 
              href="tel:+15551234567" 
              className="text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              +1 (555) 123-4567
            </a>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Mon-Fri, 9AM - 6PM EST
            </p>
          </div>
        </div>
      </div>

      {/* Live Chat Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
        <div className="flex items-start">
          <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center text-purple-600 dark:text-purple-400 flex-shrink-0">
            <FiMessageCircle className="w-5 h-5" />
          </div>
          <div className="ml-3 flex-1">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white">Live Chat</h4>
            <div className="flex items-center">
              <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>
              <span className="text-sm text-green-600 dark:text-green-400">Available</span>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Mon-Fri, 9AM - 6PM EST
            </p>
          </div>
        </div>
      </div>

      {/* Knowledge Base Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
        <div className="flex items-start">
          <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/30 rounded-lg flex items-center justify-center text-orange-600 dark:text-orange-400 flex-shrink-0">
            <FiBook className="w-5 h-5" />
          </div>
          <div className="ml-3 flex-1">
            <h4 className="text-sm font-medium text-gray-900 dark:text-white">Knowledge Base</h4>
            <Link 
              to="/faq" 
              className="inline-flex items-center text-blue-600 dark:text-blue-400 hover:underline text-sm"
            >
              Browse FAQs
              <FiArrowRight className="ml-1 w-3 h-3" />
            </Link>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Find instant answers
            </p>
          </div>
        </div>
      </div>

      {/* Social Media Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-5 shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 dark:border-gray-700">
        <h4 className="text-sm font-medium text-gray-900 dark:text-white mb-3">Connect With Us</h4>
        <div className="flex space-x-4">
          <a 
            href="https://twitter.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-400 transition-colors"
            aria-label="Follow us on Twitter"
          >
            <FiTwitter className="w-5 h-5" />
          </a>
          <a 
            href="https://linkedin.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-blue-600 transition-colors"
            aria-label="Follow us on LinkedIn"
          >
            <FiLinkedin className="w-5 h-5" />
          </a>
          <a 
            href="https://youtube.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-red-600 transition-colors"
            aria-label="Follow us on YouTube"
          >
            <FiYoutube className="w-5 h-5" />
          </a>
          <a 
            href="https://github.com" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-700 dark:hover:text-gray-300 transition-colors"
            aria-label="Follow us on GitHub"
          >
            <FiGithub className="w-5 h-5" />
          </a>
        </div>
      </div>
    </motion.div>
  );
};

export default ContactInfoCard;