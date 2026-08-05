// FILE: frontend/src/pages/auth/LoginPage.jsx
// COMPLETE FIXED VERSION - Preserves onboarding data

import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FiEye, FiEyeOff, FiLock, FiMail, FiShield } from "react-icons/fi";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/common/Button";
import FormInput from "../../components/common/FormInput";
import { useAuth } from "../../hooks/useAuth";

/**
 *  Login Form Validation Schema
 */
const loginSchema = z.object({
  email: z
    .string()
    .email("Please enter a valid email address")
    .min(1, "Email is required"),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(100, "Password is too long"),
  rememberMe: z.boolean().optional(),
});

/**
 *  Login Page
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login, isLoading, error, clearError, isAuthenticated } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState(null);

  // Redirect if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      const from = location.state?.from?.pathname || "/dashboard";
      navigate(from, { replace: true });
    }
  }, [isAuthenticated, navigate, location]);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
      rememberMe: false,
    },
  });

  // ✅ FIXED: Don't clear onboarding data on login
  const onSubmit = async (data) => {
    setLoginError(null);
    clearError();

    try {
      // ✅ Only clear session tokens, NOT user data
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      
      // ✅ Keep onboardingData and user - they contain user's settings

      await login({
        email: data.email,
        password: data.password,
      });

      // Check if onboarding is completed
      const onboardingData = localStorage.getItem('onboardingData');
      const userData = JSON.parse(localStorage.getItem('user') || '{}');

      if (!userData.onboardingCompleted && !onboardingData) {
        console.log('🔄 No onboarding data found, redirecting to onboarding');
        navigate('/onboarding');
      } else {
        console.log('✅ Onboarding found, going to dashboard');
        navigate('/dashboard');
      }
    } catch (err) {
      setLoginError(err || 'Invalid email or password. Please try again.');
    }
  };

  // Handle Enter key press
  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !isLoading) {
      handleSubmit(onSubmit)();
    }
  };

  return (
    <>
      <Helmet>
        <title>Login - FinTrack | Sign in to Your Account</title>
        <meta
          name="description"
          content="Sign in to your FinTrack account to manage your personal finances, track expenses, and achieve your financial goals."
        />
        <meta property="og:title" content="Login - FinTrack" />
        <meta
          property="og:description"
          content="Sign in to your FinTrack account to manage your personal finances."
        />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <AuthLayout
        title="Welcome Back"
        subtitle="Sign in to your FinTrack account"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Error Message */}
          {(loginError || error) && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">
                {loginError || error}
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

          {/* Password Field */}
          <div>
            <FormInput
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter your password"
              register={register}
              error={errors.password?.message}
              touched={touchedFields.password}
              required
              autoComplete="current-password"
              onKeyDown={handleKeyDown}
              icon={<FiLock className="w-5 h-5" />}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <FiEyeOff className="w-5 h-5" />
                  ) : (
                    <FiEye className="w-5 h-5" />
                  )}
                </button>
              }
            />

            {/* Forgot Password Link */}
            <div className="flex items-center justify-end mt-2">
              <Link
                to="/forgot-password"
                className="text-sm text-blue-600 dark:text-blue-400 hover:underline"
              >
                Forgot your password?
              </Link>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center">
            <input
              id="rememberMe"
              type="checkbox"
              {...register("rememberMe")}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label
              htmlFor="rememberMe"
              className="ml-2 text-sm text-gray-600 dark:text-gray-300"
            >
              Remember me
            </label>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading}
            disabled={isLoading}
          >
            {isLoading ? "Signing in..." : "Sign In"}
          </Button>

          {/* Sign Up Link */}
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>

          {/* Security Badge */}
          <div className="flex items-center justify-center space-x-1 text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">
            <FiShield className="w-4 h-4" />
            <span>Your data is encrypted and secure</span>
          </div>
        </form>
      </AuthLayout>
    </>
  );
};

export default LoginPage;