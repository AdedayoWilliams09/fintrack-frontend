// FILE: frontend/src/pages/auth/LoginPage.jsx
// COMPLETE - Copy and paste this entire file

import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { 
  FiEye, 
  FiEyeOff, 
  FiLock, 
  FiMail, 
  FiShield,
  FiStar
} from "react-icons/fi";
import { useDispatch } from "react-redux";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/common/Button";
import FormInput from "../../components/common/FormInput";
import { useAuth } from "../../hooks/useAuth";
import { loginSuccess } from "../../store/authSlice";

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
 * 
 *  Child Explanation:
 * "This is the door to your FinTrack account. You need to enter your email
 * and password to get in. There's also a special admin door for testing!"
 * 
 *  Technical Explanation:
 * "Login page with form validation, demo mode support, and admin demo login.
 * Uses react-hook-form with Zod validation. Handles authentication and
 * redirects based on user role and onboarding status."
 */
const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const dispatch = useDispatch();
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

  /**
   * Handle regular login form submission
   */
  const onSubmit = async (data) => {
    setLoginError(null);
    clearError();

    try {
      // Clear session tokens
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');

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

  /**
   * Admin Demo Login - Bypasses normal login for testing
   * 
   * Child Explanation:
   * "This is a special door that only admins can use. It lets you test
   * the admin dashboard without having to set up a real admin account."
   * 
   * Technical Explanation:
   * "Creates a mock admin user with admin role and dispatches loginSuccess
   * directly to Redux, bypassing the API call. Used for frontend development
   * and testing of admin features."
   */
  const handleAdminDemoLogin = () => {
    console.log('🔐 Admin Demo Login: Creating admin session...');
    
    // Create admin user with all required fields
    const adminUser = {
      id: 'admin-001',
      name: 'Administrator',
      email: 'admin@fintrack.com',
      role: 'admin', // ⭐ THIS IS THE KEY - Makes it work!
      plan: 'business',
      currency: 'USD',
      onboardingCompleted: true,
      isVerified: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    const adminToken = 'admin-demo-jwt-token-' + Date.now();

    // Save to localStorage (so it persists across refreshes)
    localStorage.setItem('accessToken', adminToken);
    localStorage.setItem('user', JSON.stringify(adminUser));
    
    // Dispatch to Redux
    dispatch(loginSuccess({ 
      user: adminUser, 
      token: adminToken 
    }));
    
    console.log('✅ Admin login successful! Redirecting to /admin...');
    
    // Navigate to admin dashboard
    navigate('/admin');
  };

  /**
   * Handle Enter key press
   */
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

          {/* DEMO LOGIN SECTION - Admin Access */}
          <div className="space-y-3">
            {/* Divider */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300 dark:border-gray-700"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-3 bg-white dark:bg-gray-800 text-gray-500 dark:text-gray-400">
                  Demo Access
                </span>
              </div>
            </div>

            {/* Admin Demo Login Button */}
            <button
              onClick={handleAdminDemoLogin}
              type="button"
              className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-700 hover:to-indigo-700 text-white font-semibold rounded-lg transition-all duration-200 flex items-center justify-center gap-3 shadow-md hover:shadow-lg"
            >
              <FiShield className="w-5 h-5" />
              <span>Admin Demo Login</span>
              <FiStar className="w-4 h-4 text-yellow-300" />
            </button>

            {/* Info text */}
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              🚀 One-click access to admin dashboard for testing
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