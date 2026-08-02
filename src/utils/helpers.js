// FILE: frontend/src/utils/helpers.js
// CREATED: New file

/**
 * Round a number to 2 decimal places
 * @param {number} num - The number to round
 * @returns {number} - Rounded number
 */
export const roundToTwo = (num) => {
  if (typeof num !== 'number') return 0;
  return Math.round(num * 100) / 100;
};

/**
 * Format currency with proper decimal handling
 * @param {number} amount - The amount to format
 * @param {string} currency - Currency code (default: 'USD')
 * @returns {string} - Formatted currency string
 */
export const formatCurrency = (amount, currency = 'USD') => {
  const numAmount = typeof amount === 'number' ? amount : parseFloat(amount);
  if (isNaN(numAmount)) return '$0.00';
  
  const rounded = roundToTwo(numAmount);
  
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(rounded);
};

/**
 * Parse amount from form input
 * @param {string|number} value - The value to parse
 * @returns {number} - Parsed number rounded to 2 decimals
 */
export const parseAmount = (value) => {
  const num = parseFloat(value);
  if (isNaN(num)) return 0;
  return roundToTwo(num);
};