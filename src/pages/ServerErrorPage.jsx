// FILE: frontend/src/pages/ServerErrorPage.jsx
// CREATED: New file (Bonus)

import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiRefreshCw, FiAlertTriangle } from 'react-icons/fi';

/**
 * ServerErrorPage Component
 * 
 * Child Explanation:
 * "This page appears when something goes wrong on the server.
 * It says 'Oops! Something went wrong' and gives you buttons to try again or go home."
 * 
 * Technical Explanation:
 * "500 error page for server errors with retry functionality."
 */
const ServerErrorPage = () => {
  const navigate = useNavigate();

  const handleRetry = () => {
    navigate(0); // Refresh the page
  };

  const handleGoBack = () => {
    navigate(-1);
  };

  return (
    <>
      <Helmet>
        <title>500 - Server Error | FinTrack</title>
        <meta name="description" content="Something went wrong on our end. Please try again or return to FinTrack home." />
        <meta property="og:title" content="500 - Server Error | FinTrack" />
        <meta property="og:description" content="Something went wrong on our end." />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-md w-full"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-200 dark:border-gray-700">
            <div className="relative h-2 bg-gradient-to-r from-red-500 to-orange-500"></div>
            
            <div className="p-8 md:p-10">
              <motion.div
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
                className="flex justify-center mb-6"
              >
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                    <FiAlertTriangle className="w-12 h-12 md:w-16 md:h-16 text-red-600 dark:text-red-400" />
                  </div>
                  <div className="absolute -top-2 -right-2 bg-red-600 dark:bg-red-500 text-white text-xs md:text-sm font-bold px-2 py-1 rounded-full">
                    500
                  </div>
                </div>
              </motion.div>

              <div className="text-center">
                <motion.h1
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-2"
                >
                  Server Error
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-gray-600 dark:text-gray-400 mb-8"
                >
                  Oops! Something went wrong on our end. Please try again later.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="flex flex-col sm:flex-row gap-3 justify-center"
                >
                  <button
                    onClick={handleRetry}
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors duration-200 min-h-[44px] min-w-[44px]"
                  >
                    <FiRefreshCw className="w-5 h-5" />
                    Try Again
                  </button>

                  <Link
                    to="/"
                    className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 font-medium rounded-lg transition-colors duration-200 min-h-[44px] min-w-[44px]"
                  >
                    <FiHome className="w-5 h-5" />
                    Go Home
                  </Link>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-6 text-center"
              >
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  If the problem persists, please contact our support team.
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

export default ServerErrorPage;