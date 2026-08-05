// FILE: frontend/src/components/savings/SavingsForm.jsx


import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { motion, AnimatePresence } from 'framer-motion';
import { FiX, FiSave } from 'react-icons/fi';
import Button from '../common/Button';
import FormInput from '../common/FormInput';
import FormSelect from '../common/FormSelect';

const categoryOptions = [
  { value: 'emergency', label: 'Emergency Fund' },
  { value: 'travel', label: 'Travel' },
  { value: 'shopping', label: 'Shopping' },
  { value: 'education', label: 'Education' },
  { value: 'health', label: 'Health' },
  { value: 'home', label: 'Home' },
  { value: 'car', label: 'Car' },
  { value: 'investment', label: 'Investment' },
  { value: 'other', label: 'Other' },
];

const savingsSchema = z.object({
  name: z.string()
    .min(2, 'Goal name must be at least 2 characters')
    .max(50, 'Goal name is too long'),
  target: z.coerce.number()
    .min(0.01, 'Target amount must be greater than 0')
    .max(9999999.99, 'Target amount is too high'),
  deadline: z.string()
    .min(1, 'Please select a deadline date'),
  category: z.string()
    .min(1, 'Please select a category'),
});

/**
 * 📝 Savings Form Component (Modal)
 * 
 * 🧒 Child Explanation:
 * "This is like a form you fill out to set a savings goal.
 * You pick what you're saving for, how much you need, and when you need it by."
 * 
 * 👨‍💻 Technical Explanation:
 * "A modal form for creating and editing savings goals with validation."
 */
const SavingsForm = ({ 
  isOpen, 
  onClose, 
  onSubmit, 
  initialData = null, 
  isSubmitting = false 
}) => {
  const isEditing = !!initialData;

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, touchedFields },
  } = useForm({
    resolver: zodResolver(savingsSchema),
    defaultValues: {
      name: initialData?.name || '',
      target: initialData?.target || '',
      deadline: initialData?.deadline ? initialData.deadline.split('T')[0] : '',
      category: initialData?.category || '',
    },
  });

  useEffect(() => {
    if (isOpen) {
      reset({
        name: initialData?.name || '',
        target: initialData?.target || '',
        deadline: initialData?.deadline ? initialData.deadline.split('T')[0] : '',
        category: initialData?.category || '',
      });
    }
  }, [isOpen, initialData, reset]);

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
                  {isEditing ? 'Edit Savings Goal' : 'Create Savings Goal'}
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
                <FormInput
                  label="Goal Name"
                  name="name"
                  type="text"
                  placeholder="e.g., Emergency Fund, Vacation, New Car"
                  register={register}
                  error={errors.name?.message}
                  touched={touchedFields.name}
                  required
                />

                <FormInput
                  label="Target Amount"
                  name="target"
                  type="number"
                  placeholder="0.00"
                  step="0.01"
                  min="0"
                  register={register}
                  error={errors.target?.message}
                  touched={touchedFields.target}
                  required
                />

                <FormSelect
                  label="Category"
                  name="category"
                  options={categoryOptions}
                  register={register}
                  error={errors.category?.message}
                  touched={touchedFields.category}
                  required
                />

                <FormInput
                  label="Deadline Date"
                  name="deadline"
                  type="date"
                  register={register}
                  error={errors.deadline?.message}
                  touched={touchedFields.deadline}
                  required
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
                    {isEditing ? 'Update Goal' : 'Create Goal'}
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

export default SavingsForm;