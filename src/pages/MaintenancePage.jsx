// FILE: frontend/src/pages/MaintenancePage.jsx
// CREATED: New file

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiTool, 
  FiClock, 
  FiRefreshCw,
  FiMail,
  FiTwitter,
  FiGithub
} from 'react-icons/fi';

/**
 * MaintenancePage Component
 * 
 * Child Explanation:
 * "This page shows when the website is being worked on.
 * It tells visitors the site is under maintenance and when it will be back."
 * 
 * Technical Explanation:
 * "Maintenance page with animated icon, status message, and estimated return time.
 * Includes social links and email contact for support during downtime."
 */
const MaintenancePage = () => {
  const [timeRemaining, setTimeRemaining] = useState({
    hours: 2,
    minutes: 30,
    seconds: 0,
  });

  // Simulate countdown (for demo purposes)
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining(prev => {
        let { hours, minutes, seconds } = prev;
        
        seconds--;
        if (seconds < 0) {
          seconds = 59;
          minutes--;
        }
        if (minutes < 0) {
          minutes = 59;
          hours--;
        }
        if (hours < 0) {
          hours = 0;
          minutes = 0;
          seconds = 0;
          clearInterval(timer);
        }
        
        return { hours, minutes, seconds };
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // Format time with leading zeros
  const formatTime = (value) => {
    return String(value).padStart(2, '0');
  };

  // Estimated return time (2 hours from now)
  const estimatedReturn = new Date();
  estimatedReturn.setHours(estimatedReturn.getHours() + 2);
  estimatedReturn.setMinutes(estimatedReturn.getMinutes() + 30);

  const formattedReturnTime = estimatedReturn.toLocaleString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });

  return (
    <>
      <Helmet>
        <title>Under Maintenance - FinTrack</title>
        <meta name="description" content="FinTrack is currently under maintenance. We're making improvements and will be back shortly." />
        <meta property="og:title" content="Under Maintenance - FinTrack" />
        <meta property="og:description" content="We're currently making improvements to FinTrack. We'll be back shortly." />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800 px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="max-w-lg w-full"
        >
          {/* Main Card */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border border-gray-200 dark:border-gray-700">
            {/* Decorative Header */}
            <div className="relative h-2 bg-gradient-to-r from-yellow-500 to-orange-500">
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-yellow-500 via-orange-500 to-yellow-500"
                animate={{
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                style={{
                  backgroundSize: '200% 100%',
                }}
              />
            </div>
            
            <div className="p-8 md:p-10">
              {/* Maintenance Icon */}
              <motion.div
                initial={{ scale: 0.8, rotate: -10 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ duration: 0.5, delay: 0.2, type: 'spring' }}
                className="flex justify-center mb-6"
              >
                <div className="relative">
                  <div className="w-24 h-24 md:w-32 md:h-32 rounded-full bg-yellow-100 dark:bg-yellow-900/30 flex items-center justify-center">
                    <FiTool className="w-12 h-12 md:w-16 md:h-16 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <motion.div
                    className="absolute -top-2 -right-2 bg-yellow-500 dark:bg-yellow-400 text-white dark:text-gray-900 text-xs md:text-sm font-bold px-3 py-1 rounded-full"
                    animate={{
                      scale: [1, 1.1, 1],
                    }}
                    transition={{
                      duration: 2,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    🔧
                  </motion.div>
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
                  Under Maintenance
                </motion.h1>
                
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-gray-600 dark:text-gray-400 mb-6"
                >
                  We're currently making improvements to FinTrack.
                  <br />
                  We'll be back shortly!
                </motion.p>

                {/* Progress/Countdown */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mb-6"
                >
                  <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-2">
                    <FiClock className="w-4 h-4" />
                    <span>Estimated return:</span>
                    <span className="font-medium text-gray-700 dark:text-gray-300">
                      {formattedReturnTime}
                    </span>
                  </div>

                  {/* Countdown Timer */}
                  <div className="flex items-center justify-center gap-3 mt-4">
                    <div className="text-center">
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                        {formatTime(timeRemaining.hours)}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Hours</div>
                    </div>
                    <span className="text-2xl text-gray-400 dark:text-gray-600">:</span>
                    <div className="text-center">
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                        {formatTime(timeRemaining.minutes)}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Minutes</div>
                    </div>
                    <span className="text-2xl text-gray-400 dark:text-gray-600">:</span>
                    <div className="text-center">
                      <div className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
                        {formatTime(timeRemaining.seconds)}
                      </div>
                      <div className="text-xs text-gray-500 dark:text-gray-400">Seconds</div>
                    </div>
                  </div>
                </motion.div>

                {/* Progress Bar */}
                <motion.div
                  initial={{ opacity: 0, scaleX: 0 }}
                  animate={{ opacity: 1, scaleX: 1 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                  className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-6 overflow-hidden"
                >
                  <motion.div
                    className="h-full bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full"
                    initial={{ width: '0%' }}
                    animate={{ width: '75%' }}
                    transition={{ delay: 0.8, duration: 1.5 }}
                  />
                </motion.div>

                {/* Refresh Button */}
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  onClick={() => window.location.reload()}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-yellow-500 hover:bg-yellow-600 text-white font-medium rounded-lg transition-colors duration-200 min-h-[44px] min-w-[44px]"
                >
                  <FiRefreshCw className="w-5 h-5" />
                  Check Status
                </motion.button>
              </div>

              {/* Contact Information */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700"
              >
                <p className="text-xs text-center text-gray-500 dark:text-gray-400 mb-3">
                  Need immediate assistance?
                </p>
                <div className="flex items-center justify-center gap-4">
                  <a
                    href="mailto:support@fintrack.com"
                    className="text-gray-500 hover:text-yellow-600 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors"
                    aria-label="Email support"
                  >
                    <FiMail className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-yellow-600 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors"
                    aria-label="Twitter"
                  >
                    <FiTwitter className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="text-gray-500 hover:text-yellow-600 dark:text-gray-400 dark:hover:text-yellow-400 transition-colors"
                    aria-label="GitHub"
                  >
                    <FiGithub className="w-5 h-5" />
                  </a>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Footer */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="text-center text-xs text-gray-500 dark:text-gray-400 mt-6"
          >
            © {new Date().getFullYear()} FinTrack. All rights reserved.
          </motion.p>
        </motion.div>
      </div>
    </>
  );
};

export default MaintenancePage;