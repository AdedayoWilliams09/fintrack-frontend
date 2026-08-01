// FILE: frontend/src/pages/auth/VerifyEmailPage.jsx

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiCheckCircle, FiXCircle, FiLoader, FiArrowRight, FiShield } from 'react-icons/fi';
import AuthLayout from '../../components/layout/AuthLayout';
import Button from '../../components/common/Button';
import { useAuth } from '../../hooks/useAuth';

/**
 * 🔐 Verify Email Page
 * 
 * 🧒 Child Explanation:
 * "This is like checking your ID at the door. When you click the link in your email,
 * this page checks that the link is valid and confirms your email address."
 * 
 * 👨‍💻 Technical Explanation:
 * "The email verification page validates the verification token and updates the user's verification status."
 */
const VerifyEmailPage = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const { verifyEmail, isLoading, error, clearError, isAuthenticated } = useAuth();
  
  // ✅ Removed TypeScript generic type parameter
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('Verifying your email...');
  const [verificationError, setVerificationError] = useState(null);

  useEffect(() => {
    const verify = async () => {
      clearError();
      
      try {
        const result = await verifyEmail(token);
        setStatus('success');
        setMessage(result.message || 'Email verified successfully! Your account is now active.');
      } catch (err) {
        setStatus('error');
        setVerificationError(err || 'Invalid or expired verification link.');
        setMessage('We couldn\'t verify your email address.');
      }
    };

    verify();
  }, [token, verifyEmail, clearError]);

  // Handle continue to dashboard
  const handleContinue = () => {
    if (isAuthenticated) {
      navigate('/dashboard');
    } else {
      navigate('/login');
    }
  };

  return (
    <>
      {/* 📝 SEO Meta Tags */}
      <Helmet>
        <title>Verify Email - FinTrack | Confirm Your Account</title>
        <meta 
          name="description" 
          content="Verify your FinTrack email address to activate your account and start managing your finances." 
        />
        <meta property="og:title" content="Verify Email - FinTrack" />
        <meta property="og:description" content="Verify your FinTrack email address." />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <AuthLayout 
        title={status === 'loading' ? 'Verifying Your Email' : status === 'success' ? 'Email Verified!' : 'Verification Failed'}
      >
        <div className="text-center space-y-6">
          {/* 🎯 Status Icon */}
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
          >
            {status === 'loading' && (
              <div className="w-20 h-20 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto">
                <FiLoader className="w-10 h-10 text-blue-600 dark:text-blue-400 animate-spin" />
              </div>
            )}
            {status === 'success' && (
              <div className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto">
                <FiCheckCircle className="w-10 h-10 text-green-500" />
              </div>
            )}
            {status === 'error' && (
              <div className="w-20 h-20 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto">
                <FiXCircle className="w-10 h-10 text-red-500" />
              </div>
            )}
          </motion.div>

          {/* 📝 Status Message */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
              {status === 'loading' && 'Verifying your email...'}
              {status === 'success' && 'Email Verified Successfully!'}
              {status === 'error' && 'Verification Failed'}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300 mt-2">
              {message}
            </p>
            
            {status === 'error' && verificationError && (
              <div className="mt-4 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg text-left">
                <p className="text-sm text-red-600 dark:text-red-400">
                  {verificationError}
                </p>
                <ul className="mt-2 text-xs text-gray-600 dark:text-gray-400 list-disc list-inside space-y-1">
                  <li>The verification link may have expired (valid for 24 hours)</li>
                  <li>The link may have already been used</li>
                  <li>The link URL might be incorrect</li>
                </ul>
              </div>
            )}
          </motion.div>

          {/* 🎯 Actions */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3, delay: 0.3 }}
            className="space-y-3"
          >
            {status === 'loading' && (
              <div className="flex justify-center">
                <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}

            {status === 'success' && (
              <>
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={handleContinue}
                >
                  {isAuthenticated ? 'Continue to Dashboard' : 'Go to Login'}
                  <FiArrowRight className="ml-2 inline-block" />
                </Button>
                <p className="text-xs text-gray-500 dark:text-gray-400">
                  Your account is now fully activated.
                </p>
              </>
            )}

            {status === 'error' && (
              <>
                <Link to="/login">
                  <Button variant="primary" size="lg" fullWidth>
                    Back to Login
                  </Button>
                </Link>
                <Link to="/register" className="block text-sm text-blue-600 dark:text-blue-400 hover:underline">
                  Need to create a new account?
                </Link>
                <button
                  onClick={() => window.location.reload()}
                  className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300"
                >
                  Try again
                </button>
              </>
            )}
          </motion.div>

          {/* 🔒 Security Badge */}
          <div className="flex items-center justify-center space-x-1 text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
            <FiShield className="w-4 h-4" />
            <span>Your email verification is secure</span>
          </div>
        </div>
      </AuthLayout>
    </>
  );
};

export default VerifyEmailPage;