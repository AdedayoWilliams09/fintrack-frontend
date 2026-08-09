// FILE: frontend/src/components/common/ToggleSwitch.jsx
// CREATED: New file

import React from 'react';

/**
 * ToggleSwitch Component
 * 
 * Child Explanation:
 * "This is like a light switch. You click it to turn a feature on or off.
 * Green means on, gray means off."
 * 
 * Technical Explanation:
 * "A reusable toggle switch component for feature flags and settings.
 * Supports controlled and uncontrolled usage with proper accessibility."
 */
const ToggleSwitch = ({
  label,
  description,
  checked = false,
  onChange,
  register,
  name,
  warning = false,
  disabled = false,
}) => {
  const handleClick = () => {
    if (!disabled && onChange) {
      onChange(!checked);
    }
  };

  return (
    <div className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
            {label}
          </span>
          {warning && (
            <span className="text-xs px-2 py-0.5 bg-yellow-100 dark:bg-yellow-900/50 text-yellow-700 dark:text-yellow-300 rounded-full">
              Warning
            </span>
          )}
        </div>
        {description && (
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {description}
          </p>
        )}
      </div>

      {/* Hidden input for react-hook-form */}
      <input
        type="hidden"
        {...register?.(name)}
        value={checked ? 'true' : 'false'}
      />

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={handleClick}
        disabled={disabled}
        className={`
          relative inline-flex h-6 w-11 flex-shrink-0 rounded-full 
          transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2
          ${checked ? 'bg-purple-600' : 'bg-gray-300 dark:bg-gray-600'}
          ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        `}
      >
        <span
          className={`
            inline-block h-5 w-5 transform rounded-full bg-white shadow 
            transition-transform duration-200 ease-in-out
            ${checked ? 'translate-x-6' : 'translate-x-0.5'}
          `}
        />
      </button>
    </div>
  );
};

export default ToggleSwitch;