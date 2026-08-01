// FILE: frontend/src/pages/auth/ResetPasswordPage.jsx

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FiEye, FiEyeOff, FiLock, FiCheckCircle, FiShield, FiArrowLeft } from 'react-icons/fi';
import AuthLayout from '../../components/layout/AuthLayout';
import Button from '../../components/common/Button';
import FormInput from '../../components/common/FormInput';
import { useAuth } from '../../hooks/useAuth';

/**
 * 📋 Reset Password Form Validation Schema
 */
const resetPasswordSchema = z.object({
  password: z.string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[^A-Za-z0-9]/, 'Password must contain at least one special character'),
  confirmPassword: z.string()
    .min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

/**
 * 📋 Password Strength Levels (same as RegisterPage)
 */
const getPasswordStrength = (password) => {
  let score = 0;
  if (password.length >= 8) score++;
  if (/[A-Z]/.test(password)) score++;
  if (/[a-z]/.test(password)) score++;
  if (/[0-9]/.test(password)) score++;
  if (/[^A-Za-z0-9]/.test(password)) score++;
  return score;
};

const getStrengthLabel = (score) => {
  switch (score) {
    case 0:
    case 1:
      return { label: 'Weak', color: 'text-red-500', bar: 'w-1/5 bg-red-500' };
    case 2:
      return { label: 'Fair', color: 'text-orange-500', bar: 'w-2/5 bg-orange-500' };
    case 3:
      return { label: 'Good', color: 'text-yellow-500', bar: 'w-3/5 bg-yellow-500' };
    case 4:
      return { label: 'Strong', color: 'text-green-500', bar: 'w-4/5 bg-green-500' };
    case 5:
      return { label: 'Very Strong', color: 'text-green-600', bar: 'w-full bg-green-600' };
    default:
      return { label: 'Weak', color: 'text-red-500', bar: 'w-1/5 bg-red-500' };
  }
};

/**
 * 🔐 Reset Password Page
 */
const ResetPasswordPage = () => {
  const navigate = useNavigate();
  const { token } = useParams();
  const { resetPassword, isLoading, error, clearError, isAuthenticated } = useAuth();
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formError, setFormError] = useState(null);
  const [isValidating, setIsValidating] = useState(true);
  const [tokenValid, setTokenValid] = useState(false);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);

  // Validate token on mount
  useEffect(() => {
    const validateToken = async () => {
      setIsValidating(true);
      
      // Simulate token validation
      await new Promise(resolve => setTimeout(resolve, 800));
      
      // Demo mode: accept any token except 'invalid-token' or 'expired-token'
      if (token === 'invalid-token' || token === 'expired-token') {
        setTokenValid(false);
      } else {
        setTokenValid(true);
      }
      
      setIsValidating(false);
    };
    
    validateToken();
  }, [token]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      password: '',
      confirmPassword: '',
    },
  });

  const passwordValue = watch('password') || '';
  const passwordStrength = getPasswordStrength(passwordValue);
  const strengthInfo = getStrengthLabel(passwordStrength);

  const onSubmit = async (data) => {
    setFormError(null);
    clearError();
    setIsSuccess(false);
    
    try {
      await resetPassword({
        token: token || '',
        password: data.password,
      });
      setIsSuccess(true);
    } catch (err) {
      setFormError(err || 'Password reset failed. Please try again.');
    }
  };

  // Loading state
  if (isValidating) {
    return (
      <AuthLayout title="Verifying Reset Link">
        <div className="text-center py-8">
          <div className="w-12 h-12 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-300">
            Verifying your reset link...
          </p>
        </div>
      </AuthLayout>
    );
  }

  // Invalid token state
  if (!tokenValid) {
    return (
      <AuthLayout title="Invalid Reset Link">
        <div className="text-center space-y-6">
          <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-full flex items-center justify-center mx-auto">
            <span className="text-3xl text-red-500">⚠️</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
            Invalid or Expired Link
          </h3>
          <p className="text-sm text-gray-600 dark:text-gray-300">
            The password reset link is invalid or has expired.
          </p>
          <p className="text-xs text-gray-500 dark:text-gray-400">
            Reset links expire after 1 hour for security reasons.
          </p>
          <Link to="/forgot-password">
            <Button variant="primary" fullWidth>
              Request New Reset Link
            </Button>
          </Link>
          <Link to="/login" className="inline-flex items-center text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400">
            <FiArrowLeft className="w-4 h-4 mr-1" />
            Back to Login
          </Link>
        </div>
      </AuthLayout>
    );
  }

  return (
    <>
      {/* 📝 SEO Meta Tags */}
      <Helmet>
        <title>Reset Password - FinTrack | Create New Password</title>
        <meta 
          name="description" 
          content="Reset your FinTrack password. Create a new secure password to regain access to your account." 
        />
        <meta property="og:title" content="Reset Password - FinTrack" />
        <meta property="og:description" content="Reset your FinTrack password." />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <AuthLayout 
        title="Create New Password" 
        subtitle="Enter your new password below"
      >
        {isSuccess ? (
          // ✅ Success State
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                <FiCheckCircle className="w-8 h-8 text-green-500" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                Password Reset Successful!
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-300">
                Your password has been updated. You can now login with your new password.
              </p>
            </div>

            <Link to="/login">
              <Button variant="primary" size="lg" fullWidth>
                Go to Login
              </Button>
            </Link>
          </div>
        ) : (
          // 📝 Form
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Error Message */}
            {(formError || error) && (
              <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                <p className="text-sm text-red-600 dark:text-red-400">
                  {formError || error}
                </p>
              </div>
            )}

            {/* Password Field */}
            <div>
              <FormInput
                label="New Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter new password (min 8 characters)"
                register={register}
                error={errors.password?.message}
                touched={touchedFields.password}
                required
                autoComplete="new-password"
                icon={<FiLock className="w-5 h-5" />}
                rightElement={
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                  </button>
                }
              />
              
              {/* Password Strength Indicator */}
              {passwordValue.length > 0 && (
                <div className="mt-2 space-y-1">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-32 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                        <div className={`h-full transition-all duration-300 ${strengthInfo.bar}`}></div>
                      </div>
                      <span className={`text-xs font-medium ${strengthInfo.color}`}>
                        {strengthInfo.label}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">
                      {passwordValue.length}/8 min
                    </span>
                  </div>
                  <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs">
                    <li className={`flex items-center ${passwordValue.length >= 8 ? 'text-green-500' : 'text-gray-400'}`}>
                      <span className="mr-1">•</span> Min 8 characters
                    </li>
                    <li className={`flex items-center ${/[A-Z]/.test(passwordValue) ? 'text-green-500' : 'text-gray-400'}`}>
                      <span className="mr-1">•</span> Uppercase letter
                    </li>
                    <li className={`flex items-center ${/[a-z]/.test(passwordValue) ? 'text-green-500' : 'text-gray-400'}`}>
                      <span className="mr-1">•</span> Lowercase letter
                    </li>
                    <li className={`flex items-center ${/[0-9]/.test(passwordValue) ? 'text-green-500' : 'text-gray-400'}`}>
                      <span className="mr-1">•</span> Number
                    </li>
                    <li className={`flex items-center ${/[^A-Za-z0-9]/.test(passwordValue) ? 'text-green-500' : 'text-gray-400'}`}>
                      <span className="mr-1">•</span> Special character
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* Confirm Password Field */}
            <FormInput
              label="Confirm New Password"
              name="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="Confirm your new password"
              register={register}
              error={errors.confirmPassword?.message}
              touched={touchedFields.confirmPassword}
              required
              autoComplete="new-password"
              icon={<FiLock className="w-5 h-5" />}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                >
                  {showConfirmPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              }
            />

            {/* Submit Button */}
            <Button
              type="submit"
              variant="primary"
              size="lg"
              fullWidth
              loading={isLoading}
              disabled={isLoading}
            >
              {isLoading ? 'Resetting Password...' : 'Reset Password'}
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

export default ResetPasswordPage;