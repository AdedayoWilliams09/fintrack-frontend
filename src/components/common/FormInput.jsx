// FILE: frontend/src/components/common/FormInput.jsx

import React from 'react';
import { FiAlertCircle } from 'react-icons/fi';

/**
 *  Form Input Component
 *
 *  Child Explanation:
 * "This is like a question on a form. It has a label that tells you what to write,
 * a box to type in, and it can show you if you made a mistake."
 *
 *  Technical Explanation:
 * "A reusable form input with label, validation state, icons, error messages, and helper text."
 */
const FormInput = ({
  label,
  name,
  type = 'text',
  placeholder = '',
  register,
  error,
  touched,
  required = false,
  helperText = '',
  disabled = false,
  className = '',
  icon,          // 👈 Extracted so it won't leak into <input {...props}>
  rightElement,  // 👈 Extracted so it won't leak into <input {...props}>
  ...props
}) => {
  const hasError = Boolean(error && touched);

  // Invoke register(name) if available
  const registerProps = register ? register(name) : {};

  return (
    <div className={`w-full ${className}`}>
      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
        >
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}

      {/* Input Container */}
      <div className="relative rounded-md shadow-sm">
        {/* Left Icon */}
        {icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 dark:text-gray-500">
            {icon}
          </div>
        )}

        {/* Input Field */}
        <input
          id={name}
          type={type}
          placeholder={placeholder}
          disabled={disabled}
          {...registerProps} // Binds react-hook-form's name, ref, onChange, onBlur
          {...props}          // Safe from custom props now!
          className={`w-full py-2.5 rounded-lg border transition-colors duration-200 min-h-[44px] ${
            icon ? 'pl-10' : 'pl-4'
          } ${rightElement ? 'pr-12' : 'pr-4'} ${
            hasError
              ? 'border-red-500 dark:border-red-400 focus:ring-red-500'
              : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20'
          } bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
            disabled ? 'opacity-60 cursor-not-allowed' : ''
          }`}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${name}-error` : undefined}
        />

        {/* Right Element (e.g. Show/Hide Password button) */}
        {rightElement && (
          <div className="absolute inset-y-0 right-0 pr-1 flex items-center">
            {rightElement}
          </div>
        )}
      </div>

      {/* Helper Text */}
      {helperText && !hasError && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {helperText}
        </p>
      )}

      {/* Error Message */}
      {hasError && (
        <div className="mt-1 flex items-center text-sm text-red-600 dark:text-red-400">
          <FiAlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
          <span id={`${name}-error`}>{error}</span>
        </div>
      )}
    </div>
  );
};

export default FormInput;