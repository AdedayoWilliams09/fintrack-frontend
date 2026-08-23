// FILE: frontend/src/components/budget/BudgetForm.jsx
// COMPLETE FIXED - Shows currency symbol

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSave, FiDollarSign } from 'react-icons/fi';
import Button from '../common/Button';
import FormInput from '../common/FormInput';
import FormSelect from '../common/FormSelect';

const categoryOptions = [
  { value: 'food', label: 'Food & Dining' },
  { value: 'transportation', label: 'Transportation' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'entertainment', label: 'Entertainment' },
  { value: 'utilities', label: 'Utilities' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'education', label: 'Education' },
  { value: 'rent', label: 'Rent & Housing' },
  { value: 'insurance', label: 'Insurance' },
  { value: 'other', label: 'Other' },
];

const periodOptions = [
  { value: 'weekly', label: 'Weekly' },
  { value: 'monthly', label: 'Monthly' },
  { value: 'yearly', label: 'Yearly' },
];

/**
 * 📝 Budget Form Component (Modal)
 */
const BudgetForm = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  initialData = null, 
  isSubmitting = false, 
  defaultBudget = 0,
  existingCategories = [],
  currencySymbol = '$', // ✅ Added this prop
}) => {
  const isEditing = !!initialData;

  const allCategoryOptions = categoryOptions;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(z.object({
      category: z.string()
        .min(1, 'Please select a category')
        .refine((value) => {
          if (isEditing && initialData?.category === value) {
            return true;
          }
          if (existingCategories.includes(value)) {
            return false;
          }
          return true;
        }, {
          message: 'A budget for this category already exists',
        }),
      amount: z.coerce.number().min(0.01, 'Budget amount must be greater than 0'),
      period: z.string().min(1, 'Please select a period'),
    })),
    defaultValues: {
      category: initialData?.category || '',
      amount: initialData?.amount || defaultBudget,
      period: initialData?.period || 'monthly',
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        category: initialData?.category || '',
        amount: initialData?.amount || defaultBudget,
        period: initialData?.period || 'monthly',
      });
    }
  }, [isOpen, initialData, defaultBudget, reset]);

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleClose}
            className="fixed inset-0 bg-black/50 z-40"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl max-w-md w-full p-6 shadow-2xl border border-gray-200 dark:border-gray-700">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {isEditing ? 'Edit Budget' : 'Create Budget'}
                </h3>
                <button
                  onClick={handleClose}
                  className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                  aria-label="Close"
                >
                  <FiX className="w-6 h-6" />
                </button>
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                <FormSelect
                  label="Category"
                  name="category"
                  options={allCategoryOptions}
                  register={register}
                  error={errors.category?.message}
                  touched={touchedFields.category}
                  required
                  helperText={isEditing ? "Select a different category" : "Select the spending category"}
                />

                {errors.category && (
                  <div className="-mt-2 text-sm text-red-600 dark:text-red-400 flex items-center gap-1 font-medium">
                    <span>⚠️</span> {errors.category.message}
                  </div>
                )}

                {/* ✅ FIXED: Show currency symbol in amount input */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Budget Amount <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 dark:text-gray-400 font-medium">
                      {currencySymbol}
                    </div>
                    <input
                      type="number"
                      step="0.01"
                      min="0"
                      placeholder="0.00"
                      {...register('amount')}
                      className={`w-full pl-8 pr-4 py-2.5 bg-gray-50 dark:bg-gray-900 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:text-white transition-colors min-h-[44px]
                        ${errors.amount ? 'border-red-500 dark:border-red-500' : 'border-gray-200 dark:border-gray-600'}`}
                    />
                  </div>
                  {errors.amount && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.amount.message}
                    </p>
                  )}
                  <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                    Set your spending limit in {currencySymbol}
                  </p>
                </div>

                <FormSelect
                  label="Period"
                  name="period"
                  options={periodOptions}
                  register={register}
                  error={errors.period?.message}
                  touched={touchedFields.period}
                  required
                  helperText="How often does this budget reset?"
                />

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-3 pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    fullWidth
                    loading={isSubmitting}
                    disabled={isSubmitting}
                  >
                    <FiSave className="w-4 h-4 mr-1" />
                    {isEditing ? 'Update Budget' : 'Create Budget'}
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="lg"
                    fullWidth
                    onClick={handleClose}
                    disabled={isSubmitting}
                  >
                    Cancel
                  </Button>
                </div>
              </form>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default BudgetForm;