// FILE: frontend/src/components/common/FormTextarea.jsx


import { FiAlertCircle } from 'react-icons/fi';

/**
 *  Form Textarea Component
 * 
 *  Child Explanation:
 * "This is like a big blank space where you can write lots of text.
 * It shows you how many characters you have left."
 * 
 *  Technical Explanation:
 * "A reusable textarea component with character counter, validation, and dark mode support."
 */
const FormTextarea = ({
  label,
  name,
  placeholder = '',
  value = '',
  register,      
  error,
  touched,
  required = false,
  helperText = '',
  maxLength = 5000,
  rows = 6,
  disabled = false,
  className = '',
  ...props
}) => {
  const hasError = Boolean(error && touched);
  const charactersRemaining = maxLength - (value?.length || 0);

  // Combine register handlers with custom ones if provided
  const registerProps = register ? register(name) : {};

  return (
    <div className={`w-full ${className}`}>
      {/* Label */}
      <label 
        htmlFor={name}
        className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>

      {/* Textarea */}
      <textarea
        id={name}
        placeholder={placeholder}
        rows={rows}
        maxLength={maxLength}
        disabled={disabled}
        {...registerProps} 
        {...props}
        className={`w-full px-4 py-2.5 rounded-lg border transition-colors duration-200 resize-none ${
          hasError
            ? 'border-red-500 dark:border-red-400 focus:ring-red-500'
            : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20'
        } bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 ${
          disabled ? 'opacity-60 cursor-not-allowed' : ''
        }`}
        aria-invalid={hasError}
        aria-describedby={hasError ? `${name}-error` : undefined}
      />

      {/* Helper Text & Character Counter */}
      <div className="mt-1 flex justify-between items-start">
        <div>
          {helperText && !hasError && (
            <p className="text-sm text-gray-500 dark:text-gray-400">
              {helperText}
            </p>
          )}
          {hasError && (
            <div className="flex items-center text-sm text-red-600 dark:text-red-400">
              <FiAlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
              <span id={`${name}-error`}>{error}</span>
            </div>
          )}
        </div>
        {maxLength && (
          <p className={`text-sm whitespace-nowrap ml-4 ${
            charactersRemaining < 100 
              ? 'text-red-500 dark:text-red-400' 
              : 'text-gray-400 dark:text-gray-500'
          }`}>
            {charactersRemaining} characters remaining
          </p>
        )}
      </div>
    </div>
  );
};

export default FormTextarea;