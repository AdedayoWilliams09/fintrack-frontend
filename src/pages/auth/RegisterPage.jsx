// FILE: frontend/src/pages/auth/RegisterPage.jsx
// COMPLETE FIXED VERSION - Preserves onboarding data

import { useState, useEffect } from "react";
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
  FiUser,
  FiShield,
  FiCheck,
} from "react-icons/fi";
import AuthLayout from "../../components/layout/AuthLayout";
import Button from "../../components/common/Button";
import FormInput from "../../components/common/FormInput";
import { useAuth } from "../../hooks/useAuth";

/**
 *  Register Form Validation Schema
 */
const registerSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(100, "Name cannot exceed 100 characters"),
    email: z
      .string()
      .email("Please enter a valid email address")
      .min(1, "Email is required"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
      .regex(/[a-z]/, "Password must contain at least one lowercase letter")
      .regex(/[0-9]/, "Password must contain at least one number")
      .regex(
        /[^A-Za-z0-9]/,
        "Password must contain at least one special character",
      ),
    confirmPassword: z.string().min(1, "Please confirm your password"),
    terms: z
      .boolean()
      .refine((val) => val === true, "You must agree to the Terms of Service"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

/**
 *  Password Strength Levels
 */
const getPasswordStrength = (password) => {
  let score = 0;
  if (!password) return score;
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
      return { label: "Weak", color: "text-red-500", bar: "w-1/5 bg-red-500" };
    case 2:
      return {
        label: "Fair",
        color: "text-orange-500",
        bar: "w-2/5 bg-orange-500",
      };
    case 3:
      return {
        label: "Good",
        color: "text-yellow-500",
        bar: "w-3/5 bg-yellow-500",
      };
    case 4:
      return {
        label: "Strong",
        color: "text-green-500",
        bar: "w-4/5 bg-green-500",
      };
    case 5:
      return {
        label: "Very Strong",
        color: "text-green-600",
        bar: "w-full bg-green-600",
      };
    default:
      return { label: "Weak", color: "text-red-500", bar: "w-1/5 bg-red-500" };
  }
};

/**
 * 🔐 Register Page
 */
const RegisterPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const {
    register: registerUser,
    isLoading,
    error,
    clearError,
    isAuthenticated,
  } = useAuth();

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [registerError, setRegisterError] = useState(null);
  const [isSuccess, setIsSuccess] = useState(false);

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
    watch,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      confirmPassword: "",
      terms: false,
    },
  });

  const passwordValue = watch("password") || "";
  const passwordStrength = getPasswordStrength(passwordValue);
  const strengthInfo = getStrengthLabel(passwordStrength);

  // ✅ FIXED: Don't clear onboarding data on register
  const onSubmit = async (data) => {
    setRegisterError(null);
    clearError();
    setIsSuccess(false);

    try {
      // ✅ Only clear session tokens, NOT user data
      localStorage.removeItem("accessToken");
      localStorage.removeItem("refreshToken");
      // ✅ Keep onboardingData and user - they contain user's settings

      await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      });
      setIsSuccess(true);
      // Redirect to onboarding for new users
      navigate("/onboarding");
    } catch (err) {
      setRegisterError(err || "Registration failed. Please try again.");
    }
  };

  return (
    <>
      {/* 📝 SEO Meta Tags */}
      <Helmet>
        <title>Register - FinTrack | Create Your Account</title>
        <meta
          name="description"
          content="Create your FinTrack account and start managing your personal finances today. Track expenses, set budgets, and achieve your financial goals."
        />
        <meta property="og:title" content="Register - FinTrack" />
        <meta
          property="og:description"
          content="Create your FinTrack account and start managing your finances."
        />
        <meta property="og:type" content="website" />
        <meta name="robots" content="noindex, nofollow" />
        <link rel="canonical" href={window.location.href} />
      </Helmet>

      <AuthLayout
        title="Create Your Account"
        subtitle="Start managing your finances today"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Error Message */}
          {(registerError || error) && (
            <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
              <p className="text-sm text-red-600 dark:text-red-400">
                {registerError || error}
              </p>
            </div>
          )}

          {/* Success Message */}
          {isSuccess && (
            <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
              <div className="flex items-center">
                <FiCheck className="w-5 h-5 text-green-500 mr-2" />
                <p className="text-sm text-green-600 dark:text-green-400">
                  Account created successfully! Redirecting to onboarding...
                </p>
              </div>
            </div>
          )}

          {/* Name Field */}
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
            autoFocus
            icon={<FiUser className="w-5 h-5" />}
          />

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
            icon={<FiMail className="w-5 h-5" />}
          />

          {/* Password Field */}
          <div>
            <FormInput
              label="Password"
              name="password"
              type={showPassword ? "text" : "password"}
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

            {/* Password Strength Indicator */}
            {passwordValue.length > 0 && (
              <div className="mt-2 space-y-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-32 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${strengthInfo.bar}`}
                      ></div>
                    </div>
                    <span
                      className={`text-xs font-medium ${strengthInfo.color}`}
                    >
                      {strengthInfo.label}
                    </span>
                  </div>
                  <span className="text-xs text-gray-400">
                    {passwordValue.length}/8 min
                  </span>
                </div>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-0.5 text-xs">
                  <li
                    className={`flex items-center ${passwordValue.length >= 8 ? "text-green-500" : "text-gray-400"}`}
                  >
                    <span className="mr-1">•</span> Min 8 characters
                  </li>
                  <li
                    className={`flex items-center ${/[A-Z]/.test(passwordValue) ? "text-green-500" : "text-gray-400"}`}
                  >
                    <span className="mr-1">•</span> Uppercase letter
                  </li>
                  <li
                    className={`flex items-center ${/[a-z]/.test(passwordValue) ? "text-green-500" : "text-gray-400"}`}
                  >
                    <span className="mr-1">•</span> Lowercase letter
                  </li>
                  <li
                    className={`flex items-center ${/[0-9]/.test(passwordValue) ? "text-green-500" : "text-gray-400"}`}
                  >
                    <span className="mr-1">•</span> Number
                  </li>
                  <li
                    className={`flex items-center ${/[^A-Za-z0-9]/.test(passwordValue) ? "text-green-500" : "text-gray-400"}`}
                  >
                    <span className="mr-1">•</span> Special character
                  </li>
                </ul>
              </div>
            )}
          </div>

          {/* Confirm Password Field */}
          <FormInput
            label="Confirm Password"
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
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
                aria-label={
                  showConfirmPassword ? "Hide password" : "Show password"
                }
              >
                {showConfirmPassword ? (
                  <FiEyeOff className="w-5 h-5" />
                ) : (
                  <FiEye className="w-5 h-5" />
                )}
              </button>
            }
          />

          {/* Terms Checkbox */}
          <div className="flex items-start">
            <div className="flex items-center h-5">
              <input
                id="terms"
                type="checkbox"
                {...register("terms")}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 mt-0.5"
              />
            </div>
            <div className="ml-3">
              <label
                htmlFor="terms"
                className="text-sm text-gray-700 dark:text-gray-300"
              >
                I agree to the{" "}
                <Link
                  to="/terms"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  to="/privacy"
                  className="text-blue-600 dark:text-blue-400 hover:underline"
                >
                  Privacy Policy
                </Link>
                <span className="text-red-500 ml-1">*</span>
              </label>
              {errors.terms && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.terms.message}
                </p>
              )}
            </div>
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
            {isLoading ? "Creating Account..." : "Create Account"}
          </Button>

          {/* Login Link */}
          <div className="text-center">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
              >
                Sign in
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

export default RegisterPage;