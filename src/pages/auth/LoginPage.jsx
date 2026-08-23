// FILE: frontend/src/pages/auth/LoginPage.jsx
// COMPLETE FIXED - Proper onboarding check

import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { FiEye, FiEyeOff, FiLock, FiMail, FiShield } from "react-icons/fi";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/common/Button";
import FormInput from "../../components/common/FormInput";
import { login, clearError } from "../../store/authSlice";

const loginSchema = z.object({
  email: z.string().email("Please enter a valid email").min(1, "Email is required"),
  password: z.string().min(6, "Password must be at least 6 characters"),
  rememberMe: z.boolean().optional(),
});

const LoginPage = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  
  const { isLoading, error } = useSelector((state) => state.auth);

  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (error) {
      toast.error(error);
      dispatch(clearError());
    }
  }, [error, dispatch]);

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

  const onSubmit = async (data) => {
    setLoginError(null);
    setIsSubmitting(true);

    try {
      const result = await dispatch(login({
        email: data.email,
        password: data.password,
        rememberMe: data.rememberMe,
      })).unwrap();

      if (result.user) {
        toast.success('Welcome back!');
        
        // ✅ Check onboarding status properly
        const userData = JSON.parse(localStorage.getItem('user') || '{}');
        const userId = userData.id || userData._id || 'anonymous';
        const onboardingKey = `onboardingData_${userId}`;
        const userSpecificOnboarding = localStorage.getItem(onboardingKey);
        const genericOnboarding = localStorage.getItem('onboardingData');
        
        let isOnboardingComplete = false;
        
        // Check user object first (most reliable)
        if (userData.onboardingCompleted === true) {
          isOnboardingComplete = true;
          console.log('✅ Onboarding complete from user object');
        }
        
        // Check user-specific onboarding
        if (!isOnboardingComplete && userSpecificOnboarding) {
          try {
            const data = JSON.parse(userSpecificOnboarding);
            if (data.completed === true) {
              isOnboardingComplete = true;
              console.log('✅ Onboarding complete from user-specific data');
            }
          } catch (e) {}
        }
        
        // Check generic onboarding (fallback)
        if (!isOnboardingComplete && genericOnboarding) {
          try {
            const data = JSON.parse(genericOnboarding);
            if (data.completed === true) {
              isOnboardingComplete = true;
              console.log('✅ Onboarding complete from generic data');
            }
          } catch (e) {}
        }
        
        console.log('🔍 Is onboarding complete?', isOnboardingComplete);
        
        // ✅ Redirect based on onboarding status
        if (!isOnboardingComplete) {
          console.log('🔄 Redirecting to onboarding...');
          navigate('/onboarding', { replace: true });
        } else {
          console.log('🔄 Redirecting to dashboard...');
          navigate('/dashboard', { replace: true });
        }
      }
    } catch (err) {
      const errorMessage = err || 'Invalid email or password. Please try again.';
      setLoginError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Login - FinTrack</title>
        <meta name="description" content="Sign in to your FinTrack account" />
        <meta name="robots" content="noindex, nofollow" />
      </Helmet>

      <AuthLayout title="Welcome Back" subtitle="Sign in to your FinTrack account">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {(loginError || error) && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">{loginError || error}</p>
            </div>
          )}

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
              icon={<FiLock className="w-5 h-5" />}
              rightElement={
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <FiEyeOff className="w-5 h-5" /> : <FiEye className="w-5 h-5" />}
                </button>
              }
            />
            <div className="flex items-center justify-end mt-2">
              <Link to="/forgot-password" className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                Forgot your password?
              </Link>
            </div>
          </div>

          <div className="flex items-center">
            <input
              id="rememberMe"
              type="checkbox"
              {...register("rememberMe")}
              className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
            />
            <label htmlFor="rememberMe" className="ml-2 text-sm text-gray-600 dark:text-gray-300">
              Remember me
            </label>
          </div>

          <Button
            type="submit"
            variant="primary"
            size="lg"
            fullWidth
            loading={isLoading || isSubmitting}
            disabled={isLoading || isSubmitting}
          >
            {isLoading || isSubmitting ? "Signing in..." : "Sign In"}
          </Button>

          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Don't have an account?{" "}
              <Link to="/register" className="font-medium text-blue-600 dark:text-blue-400 hover:underline">
                Sign up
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

export default LoginPage;