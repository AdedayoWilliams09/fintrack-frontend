// FILE: frontend/src/pages/auth/RegisterPage.jsx
// COMPLETE FIXED - Shows proper error messages

import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { FiEye, FiEyeOff, FiLock, FiMail, FiUser, FiShield } from 'react-icons/fi';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import AuthLayout from '../../components/layout/AuthLayout';
import Button from '../../components/common/Button';
import FormInput from '../../components/common/FormInput';
import { register as registerUser, clearError } from '../../store/authSlice';

const registerSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters').max(50, 'Name is too long'),
  email: z.string().email('Please enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string(),
  terms: z.boolean().refine(val => val === true, 'You must accept the terms'),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Passwords don't match",
  path: ['confirmPassword'],
});

const RegisterPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { isLoading, error, isAuthenticated } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerError, setRegisterError] = useState(null);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
      terms: false,
    },
  });

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

  const onSubmit = async (data) => {
    setRegisterError(null);
    
    try {
      const result = await dispatch(registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
        confirmPassword: data.confirmPassword,
      })).unwrap();

      if (result.success) {
        toast.success('Account created successfully!');
        navigate('/onboarding');
      }
    } catch (err) {
      // ✅ FIXED: Use the actual error message from the backend
      // The error comes from the rejected thunk
      const errorMessage = err || 'Registration failed. Please try again.';
      
      console.log('🔍 Registration error details:', err); // Debug log
      
      setRegisterError(errorMessage);
      toast.error(errorMessage);
    }
  };

  return (
    <>
      <Helmet>
        <title>Register - FinTrack | Create Your Account</title>
        <meta name="description" content="Create your FinTrack account and start managing your finances." />
      </Helmet>

      <AuthLayout title="Create Account" subtitle="Start your financial journey today">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* ✅ Show specific error message */}
          {(registerError || error) && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">
                {registerError || error}
              </p>
            </div>
          )}

          <FormInput
            label="Full Name"
            name="name"
            type="text"
            placeholder="Enter your full name"
            register={register}
            error={errors.name?.message}
            touched={touchedFields.name}
            required
            autoComplete="name"
            icon={<FiUser className="w-5 h-5" />}
          />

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
            icon={<FiMail className="w-5 h-5" />}
          />

          <FormInput
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            placeholder="Create a password (min 8 characters)"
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

          <FormInput
            label="Confirm Password"
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder="Confirm your password"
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

          <div className="flex items-start">
            <input
              id="terms"
              type="checkbox"
              {...register('terms')}
              className="mt-1 w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="terms" className="ml-2 text-sm text-gray-600 dark:text-gray-300">
              I agree to the{' '}
              <Link to="/terms" className="text-blue-600 dark:text-blue-400 hover:underline">
                Terms of Service
              </Link>
              {' '}and{' '}
              <Link to="/privacy" className="text-blue-600 dark:text-blue-400 hover:underline">
                Privacy Policy
              </Link>
            </label>
          </div>
          {errors.terms && (
            <p className="text-sm text-red-600 dark:text-red-400">{errors.terms.message}</p>
          )}

          <Button type="submit" variant="primary" size="lg" fullWidth loading={isLoading} disabled={isLoading}>
            {isLoading ? 'Creating Account...' : 'Create Account'}
          </Button>

          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{' '}
              <Link to="/login" className="font-medium text-blue-600 dark:text-blue-400 hover:underline">
                Sign in
              </Link>
            </p>
          </div>

          <div className="flex items-center justify-center space-x-1 text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
            <FiShield className="w-4 h-4" />
            <span>Your data is encrypted and secure</span>
          </div>
        </form>
      </AuthLayout>
    </>
  );
};

export default RegisterPage;