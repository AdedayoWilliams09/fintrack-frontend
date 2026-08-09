// FILE: frontend/src/pages/NotFoundPage.jsx
// CREATED: New file

import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiArrowLeft, FiAlertCircle } from 'react-icons/fi';

/**
 * NotFoundPage Component
 * 
 * Child Explanation:
 * "This page appears when you try to go somewhere that doesn't exist.
 * It shows a friendly message and gives you buttons to go back home or go back."
 * 
 * Technical Explanation:
 * "404 error page with animated content and navigation options.
 * Uses framer-motion for entrance animations and provides
 * both 'Go Home' and 'Go Back' functionality."
 */
const NotFoundPage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <>
      <Helmet>
        <title>404 - Page Not Found | FinTrack</title>
        <meta name="description" content="Oops! The page you're looking for doesn't exist. Return to FinTrack home or go back to the previous page." />
        <meta property="og:title" content="404 - Page Not Found | FinTrack" />
        <meta property="og:description" content="The page you're looking for doesn't exist." />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-md w-full"
        >
          {/* Main Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            {/* Decorative Header */}
            <div className="relative h-2 bg-gradient-to-r from-purple-500 to-indigo-500"></div>
            
            <div className="p-8 md:p-10">
              {/* 404 Icon */}
              <motion.div
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
                className="flex justify-center mb-6"
              >
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-purple-100 dark:bg-purple-900/30 flex items-center justify-center">
                    <FiAlertCircle className="w-12 h-12 md:w-16 md:h-16 text-purple-600 dark:text-purple-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-purple-600 dark:bg-purple-500 text-white text-xs md:text-sm font-bold px-2 py-1 rounded-full">
                    404
                  </div>
                </div>
              </motion.div>

              {/* Content */}
              <div className="text-center">
                <motion.h1
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2"
                >
                  Page Not Found
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-gray-600 dark:text-gray-400 mb-8"
                >
                  Oops! The page you're looking for doesn't exist or has been moved.
                </motion.p>

                {/* Action Buttons */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-3 justify-center"
                >
                  {/* Go Home Button */}
                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white font-medium rounded-lg transition-colors duration-200 min-h-[44px] min-w-[44px]"
                  >
                    <FiHome className="w-5 h-5" />
                    Go Home
                  </Link>

                  {/* Go Back Button */}
                  <button
                    onClick={handleGoBack}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors duration-200 min-h-[44px] min-w-[44px]"
                  >
                    <FiArrowLeft className="w-5 h-5" />
                    Go Back
                  </button>
                </motion.div>
              </div>

              {/* Help Text */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-6 text-center"
              >
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  If you believe this is a mistake, please contact our support team.
                </p>
                <Link
                  to="/support"
                  className="text-xs text-purple-600 dark:text-purple-400 hover:underline mt-1 inline-block"
                >
                  Contact Support →
                </Link>
              </motion.div>
            </div>
          </div>

          {/* Footer Text */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="text-center text-xs text-gray-500 dark:text-gray-400 mt-6"
          >
            © {new Date().getFullYear()} FinTrack. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </>
  );
};

export default NotFoundPage;