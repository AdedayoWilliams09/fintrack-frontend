// FILE: frontend/src/components/common/FormSelect.jsx


import { FiAlertCircle, FiChevronDown } from 'react-icons/fi';

/**
 *  Form Select Component
 * 
 *  Child Explanation:
 * "This is like a dropdown menu where you pick one option from a list.
 * It's like choosing a flavor of ice cream from a menu."
 * 
 *  Technical Explanation:
 * "A reusable select dropdown component with validation and dark mode support."
 */
const FormSelect = ({
  label,
  name,
  options = [],
  register, 
  error,
  touched,
  required = false,
  helperText = '',
  placeholder = 'Select an option',
  disabled = false,
  className = '',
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

      {/* Select */}
      <div className="relative">
        <select
          id={name}
          disabled={disabled}
          {...registerProps} // 👈 Binds react-hook-form's name, ref, onChange, onBlur
          {...props}
          className={`w-full px-4 py-2.5 pr-10 rounded-lg border transition-colors duration-200 appearance-none min-h-[44px] ${
            hasError
              ? 'border-red-500 dark:border-red-400 focus:ring-red-500'
              : 'border-gray-300 dark:border-gray-600 focus:border-blue-500 dark:focus:border-blue-400 focus:ring-2 focus:ring-blue-500/20 dark:focus:ring-blue-400/20'
          } bg-white dark:bg-gray-800 text-gray-900 dark:text-white ${
            disabled ? 'opacity-60 cursor-not-allowed' : ''
          }`}
          aria-invalid={hasError}
          aria-describedby={hasError ? `${name}-error` : undefined}
        >
          <option value="">{placeholder}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <FiChevronDown className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 dark:text-gray-500 pointer-events-none" />
      </div>

      {/* Helper Text & Error */}
      {helperText && !hasError && (
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
          {helperText}
        </p>
      )}
      {hasError && (
        <div className="mt-1 flex items-center text-sm text-red-600 dark:text-red-400">
          <FiAlertCircle className="w-4 h-4 mr-1 flex-shrink-0" />
          <span id={`${name}-error`}>{error}</span>
        </div>
      )}
    </div>
  );
};

export default FormSelect;