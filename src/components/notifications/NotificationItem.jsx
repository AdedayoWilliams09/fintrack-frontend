// FILE: frontend/src/components/notifications/NotificationItem.jsx
// CREATED: New file

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { formatDistanceToNow } from 'date-fns';
import { 
  FiBell, 
  FiDollarSign, 
  FiTarget, 
  FiTrendingUp,
  FiCheckCircle,
  FiAlertCircle,
  FiX
} from 'react-icons/fi';

const notificationIcons = {
  budget: <FiDollarSign className="w-5 h-5" />,
  transaction: <FiTrendingUp className="w-5 h-5" />,
  savings: <FiTarget className="w-5 h-5" />,
  system: <FiBell className="w-5 h-5" />,
  alert: <FiAlertCircle className="w-5 h-5" />,
  success: <FiCheckCircle className="w-5 h-5" />,
};

const notificationColors = {
  budget: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  transaction: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  savings: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
  system: 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400',
  alert: 'bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400',
  success: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
};

/**
 * 🔔 Notification Item Component
 * 
 * 🧒 Child Explanation:
 * "This is like a message card that tells you something important happened.
 * Unread messages have a blue dot to show they're new."
 * 
 * 👨‍💻 Technical Explanation:
 * "A component that displays a single notification with icon, message, timestamp, and actions."
 */
const NotificationItem = ({ notification, onMarkAsRead, onDelete }) => {
  const { id, type, title, message, read, createdAt, link } = notification;
  
  const Icon = notificationIcons[type] || notificationIcons.system;
  const colorClass = notificationColors[type] || notificationColors.system;
  
  const timeAgo = formatDistanceToNow(new Date(createdAt), { addSuffix: true });

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 20 }}
      className={`relative p-4 border-b border-gray-100 dark:border-gray-700 transition-colors ${
        !read ? 'bg-blue-50/50 dark:bg-blue-900/10' : 'hover:bg-gray-50 dark:hover:bg-gray-700/30'
      }`}
    >
      <div className="flex items-start gap-3">
        {/* Icon */}
        <div className={`p-2 rounded-lg flex-shrink-0 ${colorClass}`}>
          {Icon}
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className={`text-sm font-medium ${!read ? 'text-gray-900 dark:text-white' : 'text-gray-600 dark:text-gray-400'}`}>
                {title}
              </h4>
              <p className="text-sm text-gray-600 dark:text-gray-300 mt-0.5">
                {message}
              </p>
            </div>
            
            {/* Unread dot */}
            {!read && (
              <div className="w-2 h-2 bg-blue-600 rounded-full flex-shrink-0 mt-1.5" />
            )}
          </div>

          {/* Footer */}
          <div className="flex items-center justify-between mt-2">
            <span className="text-xs text-gray-400 dark:text-gray-500">
              {timeAgo}
            </span>
            
            <div className="flex items-center gap-2">
              {link && (
                <Link
                  to={link}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline"
                >
                  View
                </Link>
              )}
              {!read && (
                <button
                  onClick={() => onMarkAsRead(id)}
                  className="text-xs text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
                >
                  Mark as read
                </button>
              )}
              <button
                onClick={() => onDelete(id)}
                className="p-1 text-gray-400 hover:text-red-600 dark:hover:text-red-400 transition-colors"
                aria-label="Delete notification"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default NotificationItem;