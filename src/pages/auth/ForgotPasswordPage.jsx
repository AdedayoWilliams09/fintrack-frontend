// FILE: frontend/src/pages/auth/ForgotPasswordPage.jsx

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FiMail, FiArrowLeft, FiCheckCircle, FiShield } from 'react-icons/fi';
import AuthLayout from '../../components/layout/AuthLayout';
import Button from '../../components/common/Button';
import FormInput from '../../components/common/FormInput';
import { useAuth } from '../../hooks/useAuth';

/**
 * 📋 Forgot Password Form Validation Schema
 */
const forgotPasswordSchema = z.object({
  email: z.string()
    .email('Please enter a valid email address')
    .min(1, 'Email is required'),
});

/**
 * 🔐 Forgot Password Page
 * 
 * 🧒 Child Explanation:
 * "This is like a lost and found for your password. You tell us your email,
 * and we send you a special link to create a new password."
 * 
 * 👨‍💻 Technical Explanation:
 * "The forgot password page allows users to request a password reset email."
 */
const ForgotPasswordPage = () => {
  const navigate = useNavigate();
  const { forgotPassword, isLoading, error, clearError, isAuthenticated } = useAuth();
  
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState(null);
  const [submittedEmail, setSubmittedEmail] = useState('');

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    watch,
  } = useForm({
    resolver: zodResolver(forgotPasswordSchema),
    defaultValues: {
      email: '',
    },
  });

  const emailValue = watch('email') || '';

  const onSubmit = async (data) => {
    setFormError(null);
    clearError();
    setIsSuccess(false);
    
    try {
      await forgotPassword(data.email);
      setSubmittedEmail(data.email);
      setIsSuccess(true);
    } catch (err) {
      setFormError(err || 'Something went wrong. Please try again.');
    }
  };

  return (
    <>
      {/* 📝 SEO Meta Tags */}
      <Helmet>
        <title>Forgot Password - FinTrack | Reset Your Password</title>
        <meta 
          name="description" 
          content="Reset your FinTrack password. Enter your email address to receive a password reset link and regain access to your account." 
        />
        <meta property="og:title" content="Forgot Password - FinTrack" />
        <meta property="og:description" content="Reset your FinTrack password." />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <AuthLayout 
        title="Reset Your Password" 
        subtitle="Enter your email to receive a password reset link"
      >
        {isSuccess ? (
          // ✅ Success State
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Check Your Email
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                We've sent a password reset link to{' '}
                <span className="font-medium text-gray-900 dark:text-white">
                  {submittedEmail}
                </span>
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">
                The link will expire in 1 hour for security reasons.
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                Didn't receive the email? Check your spam folder.
              </p>
            </div>

            <div className="space-y-3">
              <Button
                variant="primary"
                size="lg"
                fullWidth
                onClick={() => navigate('/login')}
              >
                Back to Login
              </Button>
              <button
                onClick={() => {
                  setIsSuccess(false);
                  setSubmittedEmail('');
                }}
                className="w-full text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Try again with different email
              </button>
            </div>
          </div>
        ) : (
          // 📝 Form
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            {/* Error Message */}
            {(formError || error) && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">
                  {formError || error}
                </p>
              </div>
            )}

            {/* Email Field */}
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              placeholder="Enter your email address"
              register={register}
              error={errors.email?.message}
              touched={touchedFields.email}
              required
              autoComplete="email"
              autoFocus
              icon={<FiMail className="w-5 h-5" />}
            />

            {/* Info Text */}
            <p className="text-xs text-gray-500 dark:text-gray-400 -mt-4">
              We'll send a password reset link to this email address.
            </p>

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isLoading}
              disabled={isLoading}
            >
              {isLoading ? 'Sending...' : 'Send Reset Link'}
            </Button>

            {/* Back to Login Link */}
            <div className="text-center">
              <Link 
                to="/login" 
                className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
              >
                <FiArrowLeft className="w-4 h-4 mr-1" />
                Back to Login
              </Link>
            </div>

            {/* Security Badge */}
            <div className="flex items-center justify-center space-x-1 text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
              <FiShield className="w-4 h-4" />
              <span>Your data is encrypted and secure</span>
            </div>
          </form>
        )}
      </AuthLayout>
    </>
  );
};

export default ForgotPasswordPage;